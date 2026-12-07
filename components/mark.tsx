// The small marker that opens a section: number, flame line, label.
export function Mark({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="mark">
      <span className="mark-n">{n}</span>
      <span className="mark-line" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}
