import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { images, recognition } from "@/content";
import { recognitionGroups } from "@/content/awards";
import { PageHeader } from "@/components/shared/PageHeader";
import { Gallery } from "@/components/gallery/Gallery";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Recognition",
  description: "Scholarships, research presentations, programmes, professional courses and photography recognition of Jahid Hasan.",
  path: "/recognition/",
});

export default function RecognitionPage() {
  const certImages = recognition.filter((r) => r.image).map((r) => images[r.image!]);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Recognition", path: "/recognition/" }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "ItemList", name: "Credentials of Jahid Hasan",
        itemListElement: recognition.filter((r) => r.group === "course").map((r, i) => ({
          "@type": "ListItem", position: i + 1,
          item: { "@type": "EducationalOccupationalCredential", name: r.title, credentialCategory: "Online non-credit course certificate", recognizedBy: { "@type": "Organization", name: r.issuer }, dateCreated: r.date, ...(r.verifyUrl ? { url: r.verifyUrl } : {}) },
        })),
      }} />
      <PageHeader eyebrow="Recognition" title="Scholarships, presentations and certificates"
        intro="Listed by type. Online courses are non-credit certificates completed through Coursera; they do not represent enrolment at the issuing universities." />
      <div className="container-page py-16 md:py-20">
        <section aria-labelledby="academic-h" className="pb-12">
          <p className="label">Academic recognition</p>
          <h2 id="academic-h" className="title mt-4">Scholarships and research presentation</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {recognition.filter((r) => r.tier === "academic" || r.tier === "programme").map((r) => (
              <li key={r.id} className={`card p-6 md:p-8 ${r.tier === "academic" ? "border-leaf/40" : ""}`}>
                <p className="meta tabular-nums">{r.date}</p>
                <h3 className="mt-2 text-xl font-medium text-ink">{r.title}</h3>
                <p className="mt-1 text-muted">{r.issuer}</p>
                {r.description && <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink">{r.description}</p>}
              </li>
            ))}
          </ul>
        </section>
        {recognitionGroups.map((g) => {
          const items = recognition.filter((r) => r.group === g.id && r.tier === "other");
          if (!items.length) return null;
          return (
            <section key={g.id} aria-labelledby={`g-${g.id}`} className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-10">
              <h2 id={`g-${g.id}`} className="text-xl font-medium text-ink md:col-span-4">{g.title}</h2>
              <ul className="divide-y divide-line md:col-span-8">
                {items.map((r) => (
                  <li key={r.id} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[1fr_auto] sm:gap-8">
                    <div>
                      <h3 className="font-medium text-ink">{r.title}</h3>
                      <p className="text-muted">{r.issuer}</p>
                      {r.description && <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{r.description}</p>}
                      {r.verifyUrl && (
                        <a href={r.verifyUrl} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-leaf hover:underline">
                          {r.group === "course" ? "Verify on Coursera" : "Event website"} <ArrowUpRight aria-hidden className="h-3.5 w-3.5" /><span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                    <p className="meta whitespace-nowrap tabular-nums sm:text-right">{r.date}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <section aria-labelledby="certs" className="border-t border-line pt-12">
          <h2 id="certs" className="text-xl font-medium text-ink">Certificates</h2>
          <details className="group mt-5 rounded-[var(--radius-lg)] border border-line bg-white">
            <summary className="action flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-medium text-ink">
              <span>Show certificate images <span className="text-muted">({certImages.length})</span></span>
              <span aria-hidden className="text-leaf transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="border-t border-line px-6 pb-6 pt-5">
              <p className="mb-6 max-w-2xl text-sm text-muted">Certificates that contain no private identifiers. Certificates showing registration numbers or family details are kept offline.</p>
              <Gallery items={certImages} label="Certificates" sizes="(min-width: 1024px) 30vw, 50vw" />
            </div>
          </details>
        </section>
      </div>
    </>
  );
}
