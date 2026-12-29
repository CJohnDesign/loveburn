"use client";

import { useId, useRef, useState } from "react";
import type { IntakeKind } from "@/lib/intake";

type State = "idle" | "pending" | "done" | "failed";

// A real form. It posts to /api/intake, which saves the answers in this concept's own database.
// Nothing goes to Love Burn and no email is sent.
export function IntakeForm({ kind }: { kind: IntakeKind }) {
  const uid = useId();
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState("");
  const [ref, setRef] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "pending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const values: Record<string, unknown> = {};
    for (const f of kind.fields) values[f.name] = f.type === "checkbox" ? data.get(f.name) === "on" : String(data.get(f.name) ?? "");
    setState("pending");
    setProblem("");
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: kind.slug, values, website: String(data.get("website") ?? ""), path: window.location.pathname }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; ref?: string; errors?: Record<string, string>; message?: string };
      if (res.ok && body.ok) {
        setRef(body.ref ?? "");
        setErrors({});
        setState("done");
        requestAnimationFrame(() => doneRef.current?.focus());
        return;
      }
      setErrors(body.errors ?? {});
      setProblem(body.message ?? "That did not save. Try again in a moment.");
      setState("failed");
      const first = Object.keys(body.errors ?? {})[0];
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
    } catch {
      setProblem("That did not save. Check your connection and try again.");
      setState("failed");
    }
  }

  if (state === "done") {
    return (
      <div className="form-done" ref={doneRef} tabIndex={-1} role="status" data-intake-done={kind.slug}>
        <p className="form-done-title">Saved.</p>
        <p>{kind.done}</p>
        {ref && <p className="field-hint">Reference {ref}. Saved in this concept only. Nothing was sent to Love Burn.</p>}
        <button type="button" className="btn btn-outline" onClick={() => setState("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate data-intake={kind.slug}>
      <p className="form-note">
        <span className="chip chip-closed">Concept</span>
        This form saves to the redesign concept's own database. It does not reach Love Burn, and no email is sent.
      </p>
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Leave this empty</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {kind.fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const err = errors[f.name];
        const describedBy = [f.hint ? `${id}-hint` : "", err ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
        const common = { id, name: f.name, required: f.required, "aria-describedby": describedBy, "aria-invalid": err ? true : undefined };
        if (f.type === "checkbox") {
          return (
            <div className="field field-check" key={f.name}>
              <input type="checkbox" {...common} />
              <label htmlFor={id}>{f.label}</label>
            </div>
          );
        }
        return (
          <div className="field" key={f.name}>
            <label htmlFor={id}>
              {f.label}
              {!f.required && <span className="field-opt"> (optional)</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea rows={5} maxLength={f.max} {...common} />
            ) : f.type === "select" ? (
              <select defaultValue="" {...common}>
                <option value="" disabled>
                  Choose one
                </option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                type={f.type ?? "text"}
                inputMode={f.type === "number" ? "numeric" : undefined}
                min={f.type === "number" ? 0 : undefined}
                maxLength={f.max}
                autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : f.name === "name" ? "name" : undefined}
                {...common}
              />
            )}
            {f.hint && (
              <p className="field-hint" id={`${id}-hint`}>
                {f.hint}
              </p>
            )}
            {err && (
              <p className="field-err" id={`${id}-err`}>
                {err}
              </p>
            )}
          </div>
        );
      })}
      {problem && (
        <p className="field-err" role="alert">
          {problem}
        </p>
      )}
      <button type="submit" className="btn btn-solid btn-lg" aria-disabled={state === "pending"}>
        {state === "pending" ? (
          <>
            <span className="spinner" aria-hidden="true" /> Saving
          </>
        ) : (
          kind.submit
        )}
      </button>
    </form>
  );
}
