import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { presentations, publications } from "@/content";
import { PageHeader } from "@/components/shared/PageHeader";
import { PublicationEntry } from "@/components/publications/PublicationEntry";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Publications and presentations",
  description: "Peer-reviewed publication and conference presentations by Jahid Hasan, with DOI links and BibTeX/RIS citations.",
  path: "/publications/",
});

export default function PublicationsPage() {
  const articles = [...publications].sort((a, b) => b.year - a.year);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Publications", path: "/publications/" }])} />
      {articles.map((p) => (
        <JsonLd key={p.id} data={{
          "@context": "https://schema.org", "@type": "ScholarlyArticle", headline: p.title, name: p.title, datePublished: String(p.year),
          author: p.authors.map((a) => ({ "@type": "Person", name: `${a.given} ${a.family}` })),
          isPartOf: { "@type": "PublicationIssue", issueNumber: p.issue, isPartOf: { "@type": "PublicationVolume", volumeNumber: p.volume, isPartOf: { "@type": "Periodical", name: p.journal, issn: p.issn, publisher: { "@type": "Organization", name: p.publisher } } } },
          pagination: p.pages, keywords: p.keywords.join(", "),
          ...(p.doi ? { sameAs: `https://doi.org/${p.doi}`, identifier: { "@type": "PropertyValue", propertyID: "DOI", value: p.doi } } : {}),
        }} />
      ))}
      <PageHeader eyebrow="Publications" title="Publications and presentations"
        intro="My peer-reviewed output to date is one co-authored journal article from my undergraduate years. My MSc work is being prepared for presentation and publication; new items will be added here only once they are published or formally accepted." />

      <div className="container-page py-16 md:py-20">
        <section aria-labelledby="journal">
          <h2 id="journal" className="flex items-baseline justify-between border-b-2 border-forest-900 pb-3 text-3xl text-ink">
            Journal articles <span className="font-sans text-sm text-muted">{articles.length}</span>
          </h2>
          <div className="mt-10 space-y-14">
            {articles.map((p) => <div key={p.id} className="card p-6 md:p-10"><PublicationEntry pub={p} headingLevel="h3" /></div>)}
          </div>
        </section>

        <section aria-labelledby="talks" className="mt-20">
          <h2 id="talks" className="flex items-baseline justify-between border-b-2 border-forest-900 pb-3 text-3xl text-ink">
            Conference presentations <span className="font-sans text-sm text-muted">{presentations.length}</span>
          </h2>
          <ul className="mt-10 space-y-10">
            {presentations.map((t) => (
              <li key={t.id} className="grid gap-6 md:grid-cols-[7rem_1fr]">
                <div className="flex items-baseline gap-3 md:block">
                  <p className=" text-4xl text-ink">{t.year}</p>
                  <p className="meta md:mt-2">{t.format}</p>
                </div>
                <div>
                  <h3 className=" text-2xl leading-snug text-ink">{t.title ?? `${t.format}, TSB2026`}</h3>
                  <p className="mt-3 leading-relaxed text-ink">{t.event}</p>
                  <p className="mt-1 text-muted">{t.organiser} · {t.location} · {t.date}</p>
                  {t.eventUrl && (
                    <a href={t.eventUrl} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-leaf" target="_blank" rel="noopener">
                      Conference website <ArrowUpRight aria-hidden className="h-4 w-4" /><span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ongoing" className="mt-20 grid gap-6 border-t border-line pt-10 md:grid-cols-12">
          <h2 id="ongoing" className=" text-2xl text-ink md:col-span-4">Research in progress</h2>
          <p className="leading-relaxed text-muted md:col-span-8">
            Unpublished projects — including my MSc thesis on the poultry liver transcriptome and a gonadal transcriptomics study in climbing perch — are described on the <Link href="/research/" className="link-text">research pages</Link>. They are not listed as publications.
          </p>
        </section>
      </div>
    </>
  );
}
