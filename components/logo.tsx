import Link from "@/components/link";

// Their 2027 mark, untouched, beside the name set in the display face.
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <Link href="/" className="logo" aria-label="Love Burn, home">
      <img
        src="/img/mark-ringleader-128.webp"
        srcSet="/img/mark-ringleader-64.webp 64w, /img/mark-ringleader-128.webp 128w"
        sizes={`${size}px`}
        width={size}
        height={Math.round(size * 1.2)}
        alt=""
        style={{ height: size * 1.15, width: "auto" }}
      />
      <span className="logo-name">Love Burn</span>
    </Link>
  );
}
