"use client";

import { useId, useRef, useState } from "react";
import type { Field } from "@/lib/content";

// A form in the concept. It checks the fields, shows a pending state, and
// then says plainly that nothing was sent. No request leaves the browser.
export function ConceptForm({ fields, submit, done }: { fields: Field[]; submit: string; done: React.ReactNode }) {
  const uid = useId();
  const [state, setState] = useState<"idle" | "pending" | "done">("idle");
  const doneRef = useRef<HTMLDivElement>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state !== "idle") return;
    setState("pending");
    window.setTimeout(() => {
      setState("done");
      requestAnimationFrame(() => doneRef.current?.focus());
    }, 600);
  }

  if (state === "done") {
    return (
      <div className="form-done" ref={doneRef} tabIndex={-1} role="status">
        <p className="form-done-title">Nothing was sent.</p>
        <p>{done}</p>
        <button type="button" className="btn btn-outline" onClick={() => setState("idle")}>
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <p className="form-note">
        <span className="chip chip-closed">Concept</span>
        This form shows how it would work. It does not send anything to Love Burn.
      </p>
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const hintId = f.hint ? `${id}-hint` : undefined;
        const common = { id, name: f.name, required: f.required, "aria-describedby": hintId };
        return (
          <div className="field" key={f.name}>
            <label htmlFor={id}>
              {f.label}
              {!f.required && <span className="field-opt"> (optional)</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea rows={5} {...common} />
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
                autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : undefined}
                {...common}
              />
            )}
            {f.hint && (
              <p className="field-hint" id={hintId}>
                {f.hint}
              </p>
            )}
          </div>
        );
      })}
      <button type="submit" className="btn btn-solid btn-lg" aria-disabled={state === "pending"}>
        {state === "pending" ? (
          <>
            <span className="spinner" aria-hidden="true" /> Checking
          </>
        ) : (
          submit
        )}
      </button>
    </form>
  );
}
