import Link from "next/link";
import { ArrowDown, ArrowRight, Brain, Dna, Microscope, Thermometer } from "lucide-react";
import { frameworkCaption, frameworkNodes, getProject } from "@/content";
import { rich } from "@/lib/rich";
import type { FrameworkNode } from "@/content/framework";

const icons = { environment: Thermometer, expression: Dna, reproduction: Microscope, neuro: Brain };

function Node({ n }: { n: FrameworkNode }) {
  const Icon = icons[n.icon];
  const emerging = n.kind === "Emerging interest";
  return (
    <div className={`flex h-full flex-col p-6 md:p-7 ${emerging ? "rounded-[var(--radius-lg)] border border-dashed border-olive/50 bg-lime-soft/60" : "card"}`}>
      <div className="flex items-center justify-between gap-3">
        <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${emerging ? "bg-white text-olive" : "bg-lime-soft text-forest-900"}`}>
          <Icon aria-hidden className="h-5 w-5" strokeWidth={1.6} />
        </span>
        <span className={`text-[0.6875rem] font-semibold uppercase tracking-[0.12em] ${emerging ? "text-olive" : "text-leaf"}`}>{n.kind}</span>
      </div>
      <h3 className="mt-5 text-[1.3rem] font-medium leading-snug tracking-[-0.015em] text-ink">{n.title}</h3>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{n.text}</p>
      <ul className="mt-auto space-y-1 pt-5 text-sm">
        {n.projects.map((slug) => {
          const p = getProject(slug)!;
          return (
            <li key={slug}>
              <Link href={`/research/${slug}/`} className="link-text inline-flex items-start gap-1.5">
                <ArrowRight aria-hidden className="mt-[3px] h-3.5 w-3.5 shrink-0" /> {rich(p.shortTitle)}
              </Link>
            </li>
          );
        })}
        {n.link && (
          <li>
            <Link href={n.link} className="link-text inline-flex items-start gap-1.5">
              <ArrowRight aria-hidden className="mt-[3px] h-3.5 w-3.5 shrink-0" /> Future direction
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}

/** Conceptual figure: environment → gene expression → reproduction & physiology, plus the emerging direction. */
export function ResearchFramework({ headingId }: { headingId?: string }) {
  const main = frameworkNodes.filter((n) => n.kind !== "Emerging interest");
  const future = frameworkNodes.filter((n) => n.kind === "Emerging interest");
  return (
    <figure aria-labelledby={headingId} className="m-0">
      <ol className="grid gap-10 lg:grid-cols-3 lg:gap-12">
        {main.map((n, i) => (
          <li key={n.id} className="relative">
            <Node n={n} />
            {i < main.length - 1 && (
              <span aria-hidden className="absolute -bottom-[2.1rem] left-1/2 flex -translate-x-1/2 text-leaf lg:bottom-auto lg:left-auto lg:-right-[2.1rem] lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0">
                <ArrowDown className="h-5 w-5 lg:hidden" />
                <ArrowRight className="hidden h-5 w-5 lg:block" />
              </span>
            )}
          </li>
        ))}
      </ol>
      {future.map((n) => (
        <div key={n.id} className="mx-auto lg:w-2/3">
          <div aria-hidden className="mx-auto h-10 w-px border-l border-dashed border-olive/50" />
          <Node n={n} />
        </div>
      ))}
      <figcaption className="meta mt-5 max-w-3xl leading-relaxed">{frameworkCaption}</figcaption>
    </figure>
  );
}
