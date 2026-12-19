import { images } from "@/content";

type Props = {
  id: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** CSS aspect-ratio override, e.g. "4 / 5". Defaults to the image's own ratio. */
  aspect?: string;
  alt?: string;
};

/** Responsive, pre-optimised WebP with intrinsic dimensions (no layout shift) and a blurred placeholder. */
export function Picture({ id, sizes, className = "", imgClassName = "", priority = false, aspect, alt }: Props) {
  const img = images[id];
  if (!img) throw new Error(`Unknown image ${id}`);
  const srcSet = img.srcSet.map((s) => `${s.src} ${s.w}w`).join(", ");
  const fallback = img.srcSet[Math.min(1, img.srcSet.length - 1)].src;
  return (
    <div
      className={`relative overflow-hidden rounded-[var(--radius-md)] bg-line ${className}`}
      style={{ aspectRatio: aspect ?? `${img.width} / ${img.height}`, backgroundImage: `url(${img.placeholder})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- images are pre-optimised at build time for static export */}
      <img
        src={fallback}
        srcSet={srcSet}
        sizes={sizes}
        width={img.width}
        height={img.height}
        alt={alt ?? img.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
