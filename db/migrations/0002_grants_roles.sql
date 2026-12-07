-- The tenant, the permission matrix (yea/shared/roles.md section 4, cut to the modules built), and department roles.
-- Department names come from the LB27 Volunteer Handbook directory (docs/research/event.md, "Volunteering and departments").

insert into tenants (slug, name, enabled_modules) values
  ('loveburn', 'Love Burn', '["home","leads","people","pipeline","site","intake","team","log","agents","settings","portal"]');

insert into role_grants (role, module, verb) values ('owner', '*', '*');

-- Department leads: every verb on the work, read-only on team, agents and settings.
insert into role_grants (role, module, verb)
select 'admin', m, v
  from unnest(array['home','leads','people','pipeline','site','intake','log']) m,
       unnest(array['view','create','edit','approve','send','delete','export','configure']) v;
insert into role_grants (role, module, verb) values ('admin', 'team', 'view'), ('admin', 'agents', 'view'), ('admin', 'settings', 'view');

-- Crew: work the queue. No approve, delete, export or configure.
insert into role_grants (role, module, verb)
select 'staff', m, v
  from unnest(array['leads','people','pipeline']) m, unnest(array['view','create','edit']) v;
insert into role_grants (role, module, verb) values ('staff', 'home', 'view'), ('staff', 'site', 'view'), ('staff', 'intake', 'view'), ('staff', 'agents', 'view');

-- Camp organizers, artists and burners only reach their own records, through My burn.
insert into role_grants (role, module, verb, scope) values
  ('contractor', 'portal', 'view', 'own'), ('contractor', 'pipeline', 'view', 'own'), ('contractor', 'pipeline', 'create', 'own'),
  ('customer', 'portal', 'view', 'own');

-- Agent: read and draft. Never approve, never configure. Send and delete wait for a person.
insert into role_grants (role, module, verb)
select 'agent', m, 'view' from unnest(array['home','leads','people','pipeline','site','intake','log']) m;
insert into role_grants (role, module, verb)
select 'agent', m, v from unnest(array['leads','pipeline','site']) m, unnest(array['create','edit']) v;
insert into role_grants (role, module, verb, gated)
select 'agent', m, v, true from unnest(array['leads','people','pipeline','site']) m, unnest(array['send','delete']) v;

insert into roles (tenant_id, key, type, label, department, kinds, allow)
select t.id, r.key, r.type, r.label, r.department, r.kinds, r.allow::jsonb
  from tenants t,
  (values
    ('producer',        'owner', 'Producer',                 null,                    '{}'::text[], null),
    ('art_lead',        'admin', 'Art lead',                 'Art (HeARTery)',        '{art_grant}', '{"home":["view"],"pipeline":["view","create","edit","approve","export"],"people":["view","edit"],"leads":["view","edit"],"site":["view","edit"],"intake":["view"],"log":["view"]}'),
    ('placement_lead',  'admin', 'Placement lead',           'Placement & Gate',      '{theme_camp}', '{"home":["view"],"pipeline":["view","create","edit","approve","export"],"people":["view","edit"],"leads":["view","edit"],"site":["view","edit"],"intake":["view"],"log":["view"]}'),
    ('volunteer_lead',  'admin', 'Volunteer HQ lead',        'Volunteer Headquarters','{volunteer_interest}', '{"home":["view"],"leads":["view","create","edit","approve","export"],"people":["view","create","edit"],"site":["view","edit"],"intake":["view"],"log":["view"]}'),
    ('ticketing_lead',  'admin', 'Ticketing lead',           'Ticketing',             '{question}', '{"home":["view"],"leads":["view","create","edit","approve"],"people":["view","edit"],"site":["view","edit"],"intake":["view"],"log":["view"]}'),
    ('rangers_lead',    'admin', 'Rangers lead',             'Rangers',               '{}', '{"home":["view"],"leads":["view","edit"],"people":["view"],"site":["view"],"log":["view"]}'),
    ('consent_lead',    'admin', 'Consent lead',             'Consent',               '{}', '{"home":["view"],"leads":["view","edit"],"people":["view"],"site":["view","edit"],"log":["view"]}'),
    ('dmv_lead',        'admin', 'DMV lead',                 'DMV',                   '{}', '{"home":["view"],"pipeline":["view","edit","approve"],"people":["view"],"site":["view","edit"],"log":["view"]}'),
    ('crew',            'staff', 'Crew',                     null,                    '{}', null),
    ('viewer',          'staff', 'Viewer',                   null,                    '{}', '{"home":["view"],"leads":["view"],"people":["view"],"pipeline":["view"],"site":["view"],"intake":["view"]}'),
    ('camp_organizer',  'contractor', 'Camp organizer',      null,                    '{theme_camp}', null),
    ('artist',          'contractor', 'Artist',              null,                    '{art_grant}', null),
    ('burner',          'customer', 'Burner',                null,                    '{}', null)
  ) as r(key, type, label, department, kinds, allow)
 where t.slug = 'loveburn';
