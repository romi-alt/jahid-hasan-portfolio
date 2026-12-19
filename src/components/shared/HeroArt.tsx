/**
 * The illustrative DNA render (scripts/render-hero) as responsive <picture> sources.
 * `variant="hero"`: art-directed desktop / tablet / mobile compositions (home hero, LCP image, loaded eagerly).
 * `variant="band"`: the desktop composition only, for inner-page header bands; phones receive a 1-pixel placeholder
 * so no large image is downloaded where the band is too small to show it.
 */
const set = (name: string, widths: number[], ext: string) => widths.map((w) => `/images/hero/${name}-${w}.${ext} ${w}w`).join(", ");
const PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export function HeroArt({ variant = "hero", className = "", imgClassName = "" }: { variant?: "hero" | "band"; className?: string; imgClassName?: string }) {
  if (variant === "band") {
    return (
      <picture className={className}>
        <source media="(max-width: 767px)" srcSet={PIXEL} />
        <source type="image/avif" srcSet={set("hero-desktop", [1280, 1920], "avif")} sizes="60vw" />
        <source type="image/webp" srcSet={set("hero-desktop", [1280, 1920], "webp")} sizes="60vw" />
        { }
        <img src="/images/hero/hero-desktop-1280.webp" alt="" width={1280} height={720} decoding="async" fetchPriority="low" className={imgClassName} />
      </picture>
    );
  }
  return (
    <picture className={className}>
      <source media="(max-width: 767px)" type="image/avif" srcSet={set("hero-mobile", [640, 828, 1080], "avif")} sizes="100vw" />
      <source media="(max-width: 767px)" type="image/webp" srcSet={set("hero-mobile", [640, 828, 1080], "webp")} sizes="100vw" />
      <source media="(max-width: 1199px)" type="image/avif" srcSet={set("hero-tablet", [1024, 1536], "avif")} sizes="100vw" />
      <source media="(max-width: 1199px)" type="image/webp" srcSet={set("hero-tablet", [1024, 1536], "webp")} sizes="100vw" />
      <source type="image/avif" srcSet={set("hero-desktop", [1280, 1920, 2560], "avif")} sizes="100vw" />
      <source type="image/webp" srcSet={set("hero-desktop", [1280, 1920, 2560], "webp")} sizes="100vw" />
      { }
      <img src="/images/hero/hero-desktop-1920.webp" alt="" width={1920} height={1080} fetchPriority="high" decoding="async" className={imgClassName} />
    </picture>
  );
}
