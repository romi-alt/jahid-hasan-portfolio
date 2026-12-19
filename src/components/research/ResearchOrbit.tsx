"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { rich } from "@/lib/rich";

export type OrbitTopic = {
  id: string;
  label: string;
  kicker: string;
  question: string | null;
  contribution: string[];
  evidence: string;
  href: string;
  linkLabel: string;
};

/** Node positions on the orbit (percent of the square), clockwise from upper left. */
const spots = [
  { x: 14, y: 16 },
  { x: 86, y: 22 },
  { x: 88, y: 80 },
  { x: 12, y: 84 },
];

/**
 * Research focus: four topics placed on an orbit around the illustration. The topics are an ARIA tab list
 * (arrow keys move between them); the panel shows the question, Jahid's contribution and the supporting record.
 */
export function ResearchOrbit({ topics }: { topics: OrbitTopic[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = topics[active];
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const n = e.key === "Home" ? 0 : e.key === "End" ? topics.length - 1 : (i + d + topics.length) % topics.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="relative mx-auto aspect-square w-full max-w-[34rem] lg:col-span-7">
        <div aria-hidden className="absolute inset-[4%] rounded-full border border-line-strong/70" />
        <div aria-hidden className="ring-ticks orbit-spin absolute inset-[13%] rounded-full" />
        <div aria-hidden className="absolute inset-[20%] overflow-hidden rounded-full bg-mist shadow-[var(--shadow-lift)]">
          <picture>
            <source type="image/avif" srcSet="/images/hero/orbital-480.avif 480w, /images/hero/orbital-800.avif 800w, /images/hero/orbital-1200.avif 1200w" sizes="(min-width: 1024px) 22rem, 60vw" />
            { }
            <img src="/images/hero/orbital-800.webp" srcSet="/images/hero/orbital-480.webp 480w, /images/hero/orbital-800.webp 800w, /images/hero/orbital-1200.webp 1200w" sizes="(min-width: 1024px) 22rem, 60vw" alt="" width={800} height={800} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </picture>
        </div>
        <div role="tablist" aria-label="Research topics" aria-orientation="horizontal" className="absolute inset-0">
          {topics.map((topic, i) => (
            <button
              key={topic.id}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`orbit-tab-${topic.id}`}
              aria-selected={i === active}
              aria-controls="orbit-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              style={{ left: `${spots[i].x}%`, top: `${spots[i].y}%` }}
              className={`group absolute flex min-h-11 max-w-[9.5rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center sm:max-w-[11rem]`}
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm font-semibold tabular-nums transition-colors duration-300 sm:h-14 sm:w-14 ${i === active ? "border-forest-900 bg-forest-900 text-lime" : "border-line-strong bg-white text-ink group-hover:border-forest-900"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`rounded-full px-2 text-[0.8125rem] font-semibold leading-tight sm:text-sm ${i === active ? "text-ink" : "text-muted group-hover:text-ink"}`}>{rich(topic.label)}</span>
            </button>
          ))}
        </div>
        <p className="meta absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.75rem]">Illustration · original render, not research data</p>
      </div>

      <div id="orbit-panel" role="tabpanel" aria-labelledby={`orbit-tab-${t.id}`} tabIndex={0} className="card p-7 md:p-9 lg:col-span-5">
        <p className="label">{t.kicker}</p>
        <h3 className="mt-4 text-[1.6rem] font-normal leading-tight tracking-[-0.02em] text-ink">{rich(t.label)}</h3>
        {t.question && (
          <div className="mt-6">
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-subtle">Research question</p>
            <p className="mt-2 text-lg leading-snug text-ink">{rich(t.question)}</p>
          </div>
        )}
        <div className="mt-6">
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-subtle">My contribution</p>
          <ul className="mt-2 space-y-1.5 leading-relaxed text-ink">
            {t.contribution.map((c) => (<li key={c} className="flex gap-3"><span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />{rich(c)}</li>))}
          </ul>
        </div>
        <div className="mt-6 rounded-[var(--radius-md)] bg-paper px-4 py-3">
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-subtle">Record</p>
          <p className="mt-1 text-[0.9375rem] text-ink">{t.evidence}</p>
        </div>
        <Link href={t.href} className="link-arrow mt-6 text-leaf">{t.linkLabel} <ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
      </div>
    </div>
  );
}
