"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type Chip = { anchor: string; label: string; text: string };
type Msg = { who: "me" | "agent"; text: string };

// The agent chat (yea/shared/chat.md). Built to the anchor contract: a round button bottom right, Cmd/Ctrl+J,
// Esc to close, a docked panel that pushes the page, pick mode that turns any anchored row into a chip, and page
// context sent with every turn. It is switched off until a model key is set: see docs/OPEN-QUESTIONS.md.
export function ChatPanel({ on, reason, startOpen }: { on: boolean; reason: string; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const [picking, setPicking] = useState(false);
  const [chips, setChips] = useState<Chip[]>([]);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLTextAreaElement>(null);
  const path = usePathname();

  const toggle = useCallback((next: boolean) => {
    setOpen(next);
    setPicking(false);
    document.cookie = `lb_chat=${next ? 1 : 0}; path=/admin; max-age=31536000; samesite=lax`;
    if (next) requestAnimationFrame(() => box.current?.focus());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === "j" || e.key === "/")) {
        e.preventDefault();
        toggle(!open);
      } else if (e.key === "Escape" && open && !e.defaultPrevented) {
        if (picking) setPicking(false);
        else if (chips.length && document.activeElement === box.current) box.current?.blur();
        else toggle(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, picking, chips.length, toggle]);

  // Pick mode: the next click on anything anchored becomes a chip instead of a navigation.
  useEffect(() => {
    document.body.classList.toggle("chat-picking", picking);
    if (!picking) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-anchor]");
      if (!el || el.closest("[data-no-chat-pick]")) return;
      e.preventDefault();
      e.stopPropagation();
      const anchor = el.dataset.anchor!;
      setChips((c) => (c.some((x) => x.anchor === anchor) || c.length >= 12 ? c : [...c, { anchor, label: el.dataset.anchorLabel ?? anchor, text: (el.dataset.anchorCtx ?? el.innerText).slice(0, 150) }]));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [picking]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = box.current?.value.trim();
    if (!text || busy || !on) return;
    const visible = [...document.querySelectorAll<HTMLElement>(".adm-main [data-anchor]")].slice(0, 40).map((el) => ({ anchor: el.dataset.anchor, text: (el.dataset.anchorCtx ?? el.innerText).slice(0, 150) }));
    const page = document.querySelector<HTMLElement>("[data-chat-page]");
    setMsgs((m) => [...m, { who: "me", text }]);
    box.current!.value = "";
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text, history: msgs.slice(-10), page_context: { path, label: page?.dataset.chatPage ?? document.title, view: Object.fromEntries(new URLSearchParams(window.location.search)), visible, pills: chips } }),
      });
      const body = (await res.json().catch(() => ({}))) as { text?: string; message?: string };
      setMsgs((m) => [...m, { who: "agent", text: body.text ?? body.message ?? "The agent could not answer." }]);
    } catch {
      setMsgs((m) => [...m, { who: "agent", text: "The agent could not be reached." }]);
    }
    setBusy(false);
  }

  if (!open) {
    return (
      <button type="button" className="chat-fab" onClick={() => toggle(true)} aria-label="Ask the agent: open the chat (Ctrl or Cmd J)" data-no-chat-pick>
        Ask
      </button>
    );
  }

  return (
    <aside className="chat-panel" aria-label="Agent chat" data-no-chat-pick>
      <div className="chat-head">
        <strong>Agent</strong>
        <button type="button" className="adm-btn" onClick={() => toggle(false)}>
          Close
        </button>
      </div>
      <div className="chat-body" aria-live="polite">
        {!on && (
          <div className="chat-off" role="status">
            <strong>The agent is switched off.</strong>
            <p style={{ margin: "0.25rem 0 0" }}>{reason}</p>
          </div>
        )}
        {on && msgs.length === 0 && <p className="adm-muted">Ask about what is on this page, or use Pick to hand it a row.</p>}
        {msgs.map((m, i) => (
          <div key={i} className={`chat-msg${m.who === "me" ? " me" : ""}`}>
            {m.text}
          </div>
        ))}
        {busy && <p className="adm-muted">Thinking</p>}
      </div>
      <form className="chat-foot" onSubmit={send}>
        {chips.length > 0 && (
          <div className="adm-row">
            {chips.map((c) => (
              <span key={c.anchor} className="chat-chip">
                {c.label}
                <button type="button" aria-label={`Remove ${c.label}`} onClick={() => setChips((x) => x.filter((y) => y.anchor !== c.anchor))} style={{ all: "unset", cursor: "pointer" }}>
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
        <label htmlFor="chat-box" className="adm-muted">
          Message
        </label>
        <textarea id="chat-box" ref={box} rows={3} disabled={!on} placeholder={on ? "Ask about this page" : "Switched off"} onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), e.currentTarget.form?.requestSubmit())} />
        <div className="adm-row">
          <button type="button" className="adm-btn" aria-pressed={picking} onClick={() => setPicking((p) => !p)}>
            {picking ? "Picking: click a row" : "Pick"}
          </button>
          <button type="submit" className="adm-btn adm-btn-primary" aria-disabled={!on || busy}>
            Send
          </button>
        </div>
      </form>
    </aside>
  );
}
