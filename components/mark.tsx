// The script line that opens a band or a page. `n` is kept for older callers
// and no longer shown: the numbered stamps went with LB-1.
export function Mark({ children }: { n?: string; children: React.ReactNode }) {
  return <p className="mark">{children}</p>;
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The rule under the big words on their posters: two scrolls and a diamond.
// Drawn once, as plain SVG, in the current accent color.
export function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 240 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M4 12h78c8 0 12-3 12-7s-5-5-7-2 1 6 5 6" />
      <path d="M236 12h-78c-8 0-12-3-12-7s5-5 7-2-1 6-5 6" />
      <path d="M120 5l7 7-7 7-7-7z" fill="currentColor" stroke="none" />
      <circle cx="102" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="138" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Star() {
  return (
    <i className="star" aria-hidden="true">
      {"\u2605"}
    </i>
  );
}
