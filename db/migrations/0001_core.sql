-- Love Burn concept: the smallest YEA. One tenant, six user types, named department roles on top,
-- a CRM (people, requests, applications), intake runs, site pages, and the audit spine.
-- The owner login runs this. The deployed app signs in as loveburn_app (scripts/create-app-role.mjs).

create table tenants (
  id              serial primary key,
  slug            text not null unique,
  name            text not null,
  enabled_modules jsonb not null default '[]'::jsonb,
  created_at      timestamptz not null default now()
);

-- Named roles sit on a type and only trim it. allow is null (everything the type has) or {module: [verbs]}.
create table roles (
  id          serial primary key,
  tenant_id   int not null references tenants(id) on delete cascade,
  key         text not null,
  type        text not null check (type in ('owner', 'admin', 'staff', 'contractor', 'customer', 'agent')),
  label       text not null,
  department  text,
  kinds       text[] not null default '{}',
  allow       jsonb,
  unique (tenant_id, key)
);

create table users (
  id            serial primary key,
  tenant_id     int not null references tenants(id) on delete cascade,
  email         text not null,
  name          text,
  role          text not null default 'customer' check (role in ('owner', 'admin', 'staff', 'contractor', 'customer', 'agent')),
  role_key      text,
  is_demo       boolean not null default false,
  created_at    timestamptz not null default now(),
  last_seen_at  timestamptz
);
create unique index users_tenant_email on users (tenant_id, lower(email));

-- Session id is sha256 of the random token in the cookie. The raw token is never stored.
create table sessions (
  id          text primary key,
  user_id     int not null references users(id) on delete cascade,
  created_at  timestamptz not null default now(),
  expires_at  timestamptz not null,
  user_agent  text
);
create index sessions_user on sessions (user_id);

create table login_tokens (
  token_hash  text primary key,
  user_id     int not null references users(id) on delete cascade,
  created_at  timestamptz not null default now(),
  expires_at  timestamptz not null,
  used_at     timestamptz
);

create table people (
  id          serial primary key,
  tenant_id   int not null references tenants(id) on delete cascade,
  name        text not null,
  email       text,
  phone       text,
  tags        text[] not null default '{}',
  consent     jsonb not null default '{}'::jsonb,
  notes       text,
  owner_id    int references users(id) on delete set null,
  user_id     int references users(id) on delete set null,
  is_demo     boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  deleted_at  timestamptz
);
create unique index people_tenant_email on people (tenant_id, lower(email)) where email is not null and deleted_at is null;

-- One row per form submission. Answers are kept whole, as sent.
create table intake_runs (
  id           serial primary key,
  tenant_id    int not null references tenants(id) on delete cascade,
  kind         text not null,
  status       text not null default 'finished' check (status in ('started', 'finished', 'deleted')),
  person_id    int references people(id) on delete set null,
  answers      jsonb not null default '{}'::jsonb,
  source       jsonb not null default '{}'::jsonb,
  ip_hash      text,
  is_demo      boolean not null default false,
  created_at   timestamptz not null default now(),
  finished_at  timestamptz
);
create index intake_runs_time on intake_runs (tenant_id, created_at desc);

create table consents (
  id         serial primary key,
  tenant_id  int not null references tenants(id) on delete cascade,
  person_id  int references people(id) on delete cascade,
  run_id     int references intake_runs(id) on delete set null,
  channel    text not null,
  text       text not null,
  granted    boolean not null,
  at         timestamptz not null default now()
);

-- Requests: questions, volunteer interest, newsletter joins. Stage is a key, labels live in yea.config.json.
create table leads (
  id             serial primary key,
  tenant_id      int not null references tenants(id) on delete cascade,
  kind           text not null,
  stage          text not null default 'new' check (stage in ('new', 'answered', 'waiting', 'done')),
  person_id      int references people(id) on delete set null,
  intake_run_id  int references intake_runs(id) on delete set null,
  subject        text not null,
  body           text,
  department     text,
  owner_id       int references users(id) on delete set null,
  assignee_id    int references users(id) on delete set null,
  custom         jsonb not null default '{}'::jsonb,
  is_demo        boolean not null default false,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  deleted_at     timestamptz
);
create index leads_stage on leads (tenant_id, stage, created_at desc);

-- Applications: theme camps, art grant proposals. Money in cents.
create table applications (
  id             serial primary key,
  tenant_id      int not null references tenants(id) on delete cascade,
  kind           text not null,
  stage          text not null default 'submitted' check (stage in ('submitted', 'in_review', 'offered', 'accepted', 'placed', 'declined', 'withdrawn')),
  title          text not null,
  person_id      int references people(id) on delete set null,
  intake_run_id  int references intake_runs(id) on delete set null,
  summary        text,
  ask_cents      int,
  currency       text not null default 'USD',
  department     text,
  owner_id       int references users(id) on delete set null,
  assignee_id    int references users(id) on delete set null,
  custom         jsonb not null default '{}'::jsonb,
  is_demo        boolean not null default false,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  deleted_at     timestamptz
);
create index applications_stage on applications (tenant_id, stage, created_at desc);

-- Notes a person leaves on a request, application or person.
create table notes (
  id            serial primary key,
  tenant_id     int not null references tenants(id) on delete cascade,
  subject_kind  text not null check (subject_kind in ('lead', 'application', 'person')),
  subject_id    int not null,
  body          text not null,
  created_by    int references users(id) on delete set null,
  created_at    timestamptz not null default now()
);
create index notes_subject on notes (subject_kind, subject_id, created_at);

-- The public pages, one row each, so a lead can mark what needs checking and who owns it.
create table site_pages (
  id          serial primary key,
  tenant_id   int not null references tenants(id) on delete cascade,
  path        text not null,
  title       text not null,
  group_key   text not null,
  status      text not null default 'live' check (status in ('live', 'needs_review', 'hidden')),
  department  text,
  note        text,
  owner_id    int references users(id) on delete set null,
  updated_at  timestamptz not null default now(),
  unique (tenant_id, path)
);

create table role_grants (
  role    text not null check (role in ('owner', 'admin', 'staff', 'contractor', 'customer', 'agent')),
  module  text not null,
  verb    text not null check (verb in ('*', 'view', 'create', 'edit', 'approve', 'send', 'delete', 'export', 'configure')),
  scope   text not null default 'all' check (scope in ('all', 'own')),
  gated   boolean not null default false,
  primary key (role, module, verb)
);

create table change_log (
  id            bigserial primary key,
  tenant_id     int,
  actor_kind    text not null check (actor_kind in ('person', 'agent', 'system', 'anonymous')),
  actor_id      int,
  actor_label   text not null,
  subject_kind  text not null,
  subject_id    text,
  op            text not null check (op in ('insert', 'update', 'delete')),
  before        jsonb,
  after         jsonb,
  fields        text[] not null default '{}',
  undone_by     bigint references change_log(id),
  at            timestamptz not null default now()
);
create index change_log_tenant_time on change_log (tenant_id, at desc);
create index change_log_subject on change_log (subject_kind, subject_id, at desc);

create table auth_log (
  id          bigserial primary key,
  tenant_id   int,
  user_id     int,
  email_hash  text,
  method      text not null check (method in ('magic_link', 'session', 'sign_out')),
  result      text not null check (result in ('sent', 'ok', 'failed', 'throttled', 'expired_link', 'unknown_email')),
  ip          text,
  user_agent  text,
  at          timestamptz not null default now()
);
create index auth_log_time on auth_log (at desc);

-- This request's tenant. lib/db.ts sets app.tenant_slug on every query. No setting, no tenant, no rows.
create function app_tenant_id() returns int
  language sql stable security definer set search_path = public, pg_temp
  as $$ select id from tenants where slug = nullif(current_setting('app.tenant_slug', true), '') $$;

create function log_value(k text, v jsonb) returns jsonb
  language sql immutable set search_path = public, pg_temp
  as $$
    select case
      when k ~* '(token|secret|hash|password|api_key)' then '"[hidden]"'::jsonb
      when length(v::text) > 2000 then jsonb_build_object('truncated', true, 'length', length(v::text))
      else v
    end
  $$;

-- Who changed what. A trigger, so no code path can skip it. The app passes a hash of the session cookie.
create function log_change() returns trigger
  language plpgsql security definer set search_path = public, pg_temp
  as $$
declare
  b jsonb := case when tg_op <> 'INSERT' then to_jsonb(old) end;
  a jsonb := case when tg_op <> 'DELETE' then to_jsonb(new) end;
  row_data jsonb := coalesce(a, b);
  changed text[];
  session_hash text := nullif(current_setting('app.session', true), '');
  in_app boolean := nullif(current_setting('app.tenant_slug', true), '') is not null;
  kind text;
  who int;
  label text;
begin
  select coalesce(array_agg(k order by k), '{}') into changed
    from (select jsonb_object_keys(coalesce(a, '{}'::jsonb) || coalesce(b, '{}'::jsonb)) as k) keys
   where k not in ('updated_at', 'last_seen_at')
     and (a -> k) is distinct from (b -> k);
  if tg_op = 'UPDATE' and cardinality(changed) = 0 then
    return new;
  end if;

  if session_hash is not null then
    select 'person', u.id, coalesce(u.name, u.email) into kind, who, label
      from sessions s join users u on u.id = s.user_id
     where s.id = session_hash and s.expires_at > now();
  end if;
  if kind is null then
    if in_app then
      kind := 'anonymous'; label := 'public form, no session';
    else
      kind := 'system'; label := session_user;
    end if;
  end if;

  insert into change_log (tenant_id, actor_kind, actor_id, actor_label, subject_kind, subject_id, op, before, after, fields)
  values (
    coalesce((row_data ->> 'tenant_id')::int, app_tenant_id()),
    kind, who, label, tg_table_name, row_data ->> 'id', lower(tg_op),
    (select jsonb_object_agg(k, log_value(k, b -> k)) from unnest(changed) k where b ? k),
    (select jsonb_object_agg(k, log_value(k, a -> k)) from unnest(changed) k where a ? k),
    changed
  );
  return coalesce(new, old);
end;
$$;

do $$
declare t text;
begin
  for t in
    select table_name from information_schema.tables
     where table_schema = 'public' and table_type = 'BASE TABLE'
       and table_name not in ('change_log', 'auth_log', 'sessions', 'login_tokens', 'schema_migrations')
  loop
    execute format('create trigger audit_%1$s after insert or update or delete on %1$I for each row execute function log_change()', t);
  end loop;
end $$;

-- Row rules. Tables that carry a tenant check it directly.
do $$
declare t text;
begin
  for t in
    select c.table_name from information_schema.columns c
      join information_schema.tables tb using (table_schema, table_name)
     where c.table_schema = 'public' and c.column_name = 'tenant_id' and tb.table_type = 'BASE TABLE'
       and c.table_name not in ('change_log', 'auth_log')
  loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy tenant_rows on %I using (tenant_id = app_tenant_id()) with check (tenant_id = app_tenant_id())', t);
  end loop;
end $$;

-- Sign-in plumbing follows the user it belongs to.
do $$
declare t text;
begin
  foreach t in array array['sessions', 'login_tokens'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy tenant_rows on %1$I using (exists (select 1 from users p where p.id = %1$I.user_id)) with check (exists (select 1 from users p where p.id = %1$I.user_id))', t);
  end loop;
end $$;

alter table change_log enable row level security;
create policy tenant_rows on change_log for select using (tenant_id = app_tenant_id());
alter table auth_log enable row level security;
create policy tenant_rows on auth_log using (tenant_id = app_tenant_id()) with check (tenant_id = app_tenant_id());

do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'loveburn_app') then
    create role loveburn_app nologin nosuperuser nocreatedb nocreaterole nobypassrls;
  end if;
end $$;

grant usage on schema public to loveburn_app;
grant select, insert, update, delete on all tables in schema public to loveburn_app;
grant usage, select on all sequences in schema public to loveburn_app;
alter default privileges in schema public grant select, insert, update, delete on tables to loveburn_app;
alter default privileges in schema public grant usage, select on sequences to loveburn_app;

-- Take back what the app must never do.
revoke insert, update, delete on tenants, role_grants from loveburn_app;
revoke insert, update, delete, truncate on change_log from loveburn_app;
grant update (undone_by) on change_log to loveburn_app;
revoke update, delete on auth_log from loveburn_app;
