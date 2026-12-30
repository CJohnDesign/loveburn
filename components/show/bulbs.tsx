// A marquee border: one round-capped dotted stroke makes the sockets, a second
// one with every third dot makes the lit bulbs, and stepping its offset makes
// them chase. Decoration only.
export function Bulbs() {
  return (
    <svg className="mq" aria-hidden="true">
      <rect className="mq-off" x="9" y="9" rx="10" />
      <rect className="mq-on" x="9" y="9" rx="10" />
    </svg>
  );
}
