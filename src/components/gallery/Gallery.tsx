"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { ImageAsset } from "@/content";

type Props = {
  items: ImageAsset[];
  label: string;
  layout?: "grid" | "masonry";
  sizes?: string;
  attribution?: string;
};

const srcSetOf = (img: ImageAsset) => img.srcSet.map((s) => `${s.src} ${s.w}w`).join(", ");
const mid = (img: ImageAsset) => img.srcSet[Math.min(1, img.srcSet.length - 1)].src;
const largest = (img: ImageAsset) => img.srcSet[img.srcSet.length - 1].src;

/**
 * Responsive gallery + accessible lightbox built on the native <dialog> element
 * (focus containment, Escape to close). Arrow keys / buttons / swipe navigate; Z or the button toggles zoom.
 */
export function Gallery({ items, label, layout = "grid", sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", attribution }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const touchX = useRef<number | null>(null);
  // The thumbnail that opened the viewer; focus returns to it on close (WAI-ARIA dialog pattern).
  const openerRef = useRef<number | null>(null);

  const open = (i: number) => { openerRef.current = i; setIndex(i); setZoom(false); dialogRef.current?.showModal(); };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const go = useCallback((d: number) => { setZoom(false); setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)); }, [items.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onClose = () => {
      const i = openerRef.current;
      openerRef.current = null;
      setIndex(null);
      if (i !== null) requestAnimationFrame(() => triggerRefs.current[i]?.focus());
    };
    dlg.addEventListener("close", onClose);
    return () => dlg.removeEventListener("close", onClose);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    else if (e.key.toLowerCase() === "z") setZoom((z) => !z);
  };

  const current = index !== null ? items[index] : null;

  return (
    <>
      <ul aria-label={label} className={layout === "masonry" ? "columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4" : "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"}>
        {items.map((img, i) => (
          <li key={img.id} className={layout === "masonry" ? "break-inside-avoid" : ""}>
            <figure>
              <button
                ref={(el) => { triggerRefs.current[i] = el; }}
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full overflow-hidden bg-line"
                style={{ aspectRatio: layout === "masonry" ? `${img.width} / ${img.height}` : "4 / 3", backgroundImage: `url(${img.placeholder})`, backgroundSize: "cover" }}
                aria-label={`Open image ${i + 1} of ${items.length}: ${img.alt}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimised static assets */}
                <img src={mid(img)} srcSet={srcSetOf(img)} sizes={sizes} width={img.width} height={img.height} alt="" loading="lazy" decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                <span aria-hidden className="absolute bottom-2 right-2 bg-white/90 p-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ZoomIn className="h-4 w-4 text-forest-900" />
                </span>
              </button>
              <figcaption className="meta mt-2 leading-snug">{img.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? `Image viewer: ${current.alt}` : "Image viewer"}
        onKeyDown={onKeyDown}
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-forest-950/97 p-0 text-white backdrop:bg-black/70 open:flex open:flex-col"
      >
        {current && index !== null && (
          <>
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <p className="text-sm text-white/70" aria-live="polite">{index + 1} / {items.length}</p>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => setZoom((z) => !z)} className="inline-flex h-11 w-11 items-center justify-center hover:bg-white/10" aria-pressed={zoom}>
                  {zoom ? <ZoomOut aria-hidden className="h-5 w-5" /> : <ZoomIn aria-hidden className="h-5 w-5" />}
                  <span className="sr-only">{zoom ? "Zoom out" : "Zoom in"}</span>
                </button>
                <button type="button" onClick={close} className="inline-flex h-11 w-11 items-center justify-center hover:bg-white/10" autoFocus>
                  <X aria-hidden className="h-6 w-6" /><span className="sr-only">Close image viewer</span>
                </button>
              </div>
            </div>
            <div
              className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 sm:px-16"
              onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
              onTouchEnd={(e) => {
                if (touchX.current === null || zoom) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
                touchX.current = null;
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimised static assets */}
              <img
                key={current.id}
                src={largest(current)}
                srcSet={srcSetOf(current)}
                sizes="100vw"
                alt={current.alt}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
                  setZoom((z) => !z);
                }}
                style={{ transformOrigin: origin }}
                className={`max-h-full max-w-full object-contain transition-transform duration-300 ${zoom ? "scale-[2] cursor-zoom-out" : "cursor-zoom-in"}`}
              />
              {items.length > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} className="absolute left-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-black/40 hover:bg-black/60 sm:left-4">
                    <ChevronLeft aria-hidden className="h-6 w-6" /><span className="sr-only">Previous image</span>
                  </button>
                  <button type="button" onClick={() => go(1)} className="absolute right-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-black/40 hover:bg-black/60 sm:right-4">
                    <ChevronRight aria-hidden className="h-6 w-6" /><span className="sr-only">Next image</span>
                  </button>
                </>
              )}
            </div>
            <div className="px-4 py-4 text-center sm:px-6">
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/85">{current.caption}</p>
              {attribution && <p className="mt-1 text-xs text-white/55">{attribution}</p>}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
