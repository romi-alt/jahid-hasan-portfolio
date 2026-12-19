"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowDown } from "lucide-react";
import { isActive, primaryNav, secondaryNav } from "@/lib/navigation";
import { CV_PDF_PATH } from "@/lib/site";
import { Monogram } from "@/components/shared/Monogram";

/**
 * Floating capsule header. Every page opens on a dark band, so the capsule starts translucent-dark and turns white
 * once the page scrolls. Desktop links appear only when the capsule itself is wide enough (container query), so the
 * header also collapses correctly under browser text zoom (audit AUD-025).
 */
export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the route changes (render-phase reset, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) { setLastPath(pathname); setOpen(false); }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); toggleRef.current?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); toggleRef.current?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const cvActive = pathname.startsWith("/cv");

  return (
    <>
      <header id="site-header" className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4" data-tone={open ? "light" : "dark"} data-scrolled={scrolled}>
        <div className="nav-shell mx-auto max-w-[82rem]">
          <div className="capsule flex h-14 items-center justify-between gap-3 rounded-full border pl-2 pr-2 sm:h-[3.75rem] sm:pl-2.5">
            <Link href="/" className="flex min-h-11 items-center gap-2.5 rounded-full pr-2 text-[1.0625rem] font-semibold tracking-[-0.01em]">
              <Monogram className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
              <span>Jahid Hasan</span>
            </Link>

            <nav aria-label="Primary" className="nav-links items-center">
              <ul className="flex items-center gap-0.5">
                {primaryNav.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative inline-flex min-h-10 items-center rounded-full px-3.5 text-[0.9375rem] transition-colors duration-200 ${active ? "font-semibold" : "opacity-80 hover:opacity-100"}`}
                      >
                        {item.label}
                        <span aria-hidden className={`absolute inset-x-3.5 bottom-1.5 h-[2px] rounded-full bg-lime transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`} />
                      </Link>
                    </li>
                  );
                })}
                <li className="ml-2">
                  <a href={CV_PDF_PATH} download aria-current={cvActive ? "page" : undefined} className="btn btn-lime btn-sm">
                    Download CV <ArrowDown aria-hidden className="arrow-down h-4 w-4" />
                  </a>
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              <a href={CV_PDF_PATH} download className="nav-cv-compact btn btn-lime btn-sm !min-h-11 !px-4">
                CV <ArrowDown aria-hidden className="h-4 w-4" /><span className="sr-only"> (PDF download)</span>
              </a>
              <button
                ref={toggleRef}
                type="button"
                className="nav-toggle h-11 w-11 items-center justify-center rounded-full"
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => setOpen((v) => !v)}
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                {open ? <X aria-hidden className="h-6 w-6" /> : <Menu aria-hidden className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div id="mobile-nav" ref={panelRef} hidden={!open} className="on-dark fixed inset-0 z-40 overflow-y-auto bg-forest-950 pt-24 text-white">
        <nav aria-label="Mobile" className="container-page pb-10">
          <ul className="border-t border-white/12">
            {[{ href: "/", label: "Home" }, ...primaryNav].map((item, i) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-white/12">
                  <Link href={item.href} aria-current={active ? "page" : undefined}
                    className={`flex min-h-16 items-center justify-between text-[1.75rem] font-light tracking-[-0.02em] ${active ? "text-lime" : "text-white"}`}>
                    {item.label}
                    <span aria-hidden className="text-sm font-medium tabular-nums text-on-dark-muted">{String(i + 1).padStart(2, "0")}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-6 grid grid-cols-2 gap-x-4">
            {secondaryNav.filter((n) => n.href !== "/education/").map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex min-h-11 items-center text-on-dark hover:text-white">{item.label}</Link>
              </li>
            ))}
          </ul>
          <a href={CV_PDF_PATH} download className="btn btn-lime mt-8 w-full">
            Download academic CV (PDF) <ArrowDown aria-hidden className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </>
  );
}
