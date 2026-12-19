import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content-validation";
import { Picture } from "@/components/shared/Picture";
import { rich } from "@/lib/rich";
import { StatusLabel } from "./StatusLabel";

type Props = { project: Project; headingLevel?: "h2" | "h3"; imageSizes?: string; withImage?: boolean };

/** Project card. Uses the one-sentence `teaser` (no truncation, AUD-032); real photographs only, never placeholders (AUD-014). */
export function ProjectTeaser({ project, headingLevel = "h3", imageSizes = "(min-width: 1024px) 40vw, 100vw", withImage = false }: Props) {
  const H = headingLevel;
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      {withImage && project.heroImage && (
        <Picture id={project.heroImage} sizes={imageSizes} aspect="16 / 10" className="!rounded-none" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
      )}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex flex-wrap items-center gap-3"><StatusLabel status={project.status} label={project.statusLabel} />{project.period && <span className="meta">{project.period}</span>}</div>
        <p className="meta mt-4">{project.category}</p>
        <H className="mt-1.5 text-[1.3rem] font-medium leading-snug tracking-[-0.015em] text-ink">
          <Link href={`/research/${project.slug}/`} className="after:absolute after:inset-0">{rich(project.shortTitle)}</Link>
        </H>
        <p className="mt-3 leading-relaxed text-muted">{rich(project.teaser)}</p>
        <p className="mt-auto pt-6 text-sm font-semibold text-leaf"><span className="inline-flex items-center gap-1.5">View project <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span></p>
      </div>
    </article>
  );
}
