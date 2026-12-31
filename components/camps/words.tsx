// What a camp or an artist wrote about themselves. One short line is set large.
// Longer text leads with its first paragraph and reads as body after that.
export function Words({ text }: { text: string }) {
  const ps = text.split("\n");
  if (ps.length === 1 && text.length < 170) return <p className="camp-words">{text}</p>;
  return (
    <div className="camp-story">
      {ps.map((p, i) => (
        <p key={i} className={i === 0 && p.length < 420 ? "is-lead" : undefined}>
          {p}
        </p>
      ))}
    </div>
  );
}
