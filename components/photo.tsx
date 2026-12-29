import images from "@/lib/images.json";

type Name = keyof typeof images;

const srcset = (name: Name, ext: "avif" | "webp") =>
  images[name].widths.map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(", ");

export function photoSrcSet(name: Name, ext: "avif" | "webp" = "avif") {
  return srcset(name, ext);
}

export function Photo({
  name,
  alt,
  sizes,
  priority = false,
  className,
}: {
  name: Name;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const m = images[name];
  const mid = m.widths[Math.min(1, m.widths.length - 1)];
  return (
    <picture>
      <source type="image/avif" srcSet={srcset(name, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(name, "webp")} sizes={sizes} />
      <img
        className={className}
        src={`/img/${name}-${mid}.webp`}
        alt={alt}
        width={m.width}
        height={m.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        style={"color" in m ? { backgroundColor: m.color } : undefined}
      />
    </picture>
  );
}
