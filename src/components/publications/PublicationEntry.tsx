import Link from "next/link";
import { ArrowUpRight, FileDown } from "lucide-react";
import type { Publication } from "@/lib/content-validation";
import { apa, bibtexKey } from "@/lib/citations";
import { CopyButton } from "@/components/shared/CopyButton";

type Props = { pub: Publication; headingLevel?: "h2" | "h3"; showSummary?: boolean; showRelated?: boolean; featured?: boolean };

/** One bibliographic entry with citation actions. The candidate's name is highlighted; author order is preserved (Crossref-verified). */
export function PublicationEntry({ pub, headingLevel = "h3", showSummary = true, showRelated = true, featured = false }: Props) {
  const H = headingLevel;
  const key = bibtexKey(pub);
  return (
    <article className="grid gap-6 md:grid-cols-[8rem_1fr] md:gap-10" aria-labelledby={`pub-${pub.id}`}>
      <div className="flex items-baseline gap-3 md:block">
        <p className={`font-light tabular-nums tracking-[-0.04em] text-ink ${featured ? "text-6xl" : "text-5xl"}`}>{pub.year}</p>
        <p className="meta md:mt-3">Peer-reviewed journal article</p>
      </div>
      <div>
        <H id={`pub-${pub.id}`} className={`font-normal leading-snug tracking-[-0.02em] text-ink ${featured ? "text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)]" : "text-2xl"}`}>{pub.title}</H>
        <p className="mt-4 leading-relaxed text-ink">
          {pub.authors.map((a, i) => (
            <span key={i}>
              {i === pub.candidateAuthorIndex ? (
                <strong className="rounded-sm bg-lime-soft px-1 font-semibold text-forest-900 underline decoration-leaf decoration-2 underline-offset-4">{a.given} {a.family}</strong>
              ) : (<>{a.given} {a.family}</>)}
              {i < pub.authors.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
        <p className="mt-2 text-muted">
          <cite className="not-italic"><em>{pub.journal}</em></cite>
          {pub.volume && <>, {pub.volume}</>}{pub.issue && <>({pub.issue})</>}{pub.pages && <>, {pub.pages}</>}. {pub.publisher}.
        </p>
        {pub.doi && <p className="mt-1 text-sm text-muted">DOI: <a className="link-text" href={`https://doi.org/${pub.doi}`}>{pub.doi}</a></p>}
        {showSummary && <p className="measure mt-5 leading-relaxed text-ink">{pub.summary}</p>}
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="chip chip-lime">{pub.category}</span>
          {pub.keywords.slice(0, 3).map((k) => <span key={k} className="chip">{k}</span>)}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-line pt-4 text-sm font-semibold text-ink">
          {pub.fullTextUrl && (
            <a href={pub.fullTextUrl} className="action hover:text-leaf" target="_blank" rel="noopener">
              Read publication (PDF) <ArrowUpRight aria-hidden className="h-4 w-4" /><span className="sr-only"> — opens the publisher&apos;s PDF in a new tab</span>
            </a>
          )}
          {pub.doi && <a href={`https://doi.org/${pub.doi}`} className="action hover:text-leaf">DOI <ArrowUpRight aria-hidden className="h-4 w-4" /></a>}
          <CopyButton text={apa(pub)} label="Copy citation (APA)" copiedLabel="Citation copied" className="action hover:text-leaf" />
          <a href={`/citations/${key}.bib`} download className="action hover:text-leaf"><FileDown aria-hidden className="h-4 w-4" /> BibTeX</a>
          <a href={`/citations/${key}.ris`} download className="action hover:text-leaf"><FileDown aria-hidden className="h-4 w-4" /> RIS</a>
          {showRelated && pub.relatedProject && <Link href={`/research/${pub.relatedProject}/`} className="action hover:text-leaf">About this study →</Link>}
        </div>
      </div>
    </article>
  );
}
