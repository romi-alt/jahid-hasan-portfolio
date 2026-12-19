import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine } from "lucide-react";
import { profile } from "@/content/profile";
import { PageHeader } from "@/components/shared/PageHeader";
import { Picture } from "@/components/shared/Picture";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/metadata";
import { CV_PDF_PATH } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "Biography of Jahid Hasan, an MSc researcher in poultry transcriptomics and environmental stress at Suranaree University of Technology, Thailand.",
  path: "/about/",
  type: "profile",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "About", path: "/about/" }])} />
      <PageHeader eyebrow="About" title="From animal husbandry to the molecular basis of adaptation" />
      <div className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div className="relative mx-auto w-full max-w-[22rem]">
              <div aria-hidden className="ring-ticks absolute -inset-3 rounded-full opacity-60" />
              <Picture id="portrait-field" sizes="(min-width: 1024px) 24vw, 80vw" aspect="1 / 1" className="!rounded-full" imgClassName="object-[42%_30%]" />
            </div>
            <dl className="card mt-8 space-y-4 p-6 text-[0.9375rem]">
              <div><dt className="label label-plain !text-muted">Position</dt><dd className="text-ink">{profile.designation}, {profile.affiliation}</dd></div>
              <div><dt className="label label-plain !text-muted">Based in</dt><dd className="text-ink">{profile.location}</dd></div>
              <div><dt className="label label-plain !text-muted">Nationality</dt><dd className="text-ink">{profile.nationality}</dd></div>
            </dl>
            <a href={CV_PDF_PATH} download className="btn btn-dark mt-8"><ArrowDownToLine aria-hidden className="h-4 w-4" /> Download CV</a>
          </div>
        </aside>
        <div className="lg:col-span-8">
          <div className="prose-academic text-[1.125rem]">
            {profile.biography.map((p, i) => <p key={i} className={i === 0 ? "text-[1.25rem] leading-relaxed text-ink" : ""}>{p}</p>)}
          </div>

          <section id="direction" aria-labelledby="direction-h" className="mt-16 scroll-mt-24 border-t border-line pt-10">
            <h2 id="direction-h" className="title">Research direction</h2>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="label label-plain !text-muted">Central question</h3>
                <p className="mt-3 text-xl font-light leading-snug tracking-[-0.01em] text-ink">{profile.centralQuestion}</p>
              </div>
              <div>
                <h3 className="label label-plain !text-muted">Doctoral direction</h3>
                <p className="mt-3 leading-relaxed text-ink">{profile.futureDirection}</p>
              </div>
            </div>
            <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
              <div><h3 className="label label-plain !text-leaf">Current focus</h3><p className="mt-2 text-sm leading-relaxed text-ink">{profile.researchInterests.primary.join(", ")}</p></div>
              <div><h3 className="label label-plain !text-leaf">Related</h3><p className="mt-2 text-sm leading-relaxed text-ink">{profile.researchInterests.secondary.join(", ")}</p></div>
              <div><h3 className="label label-plain !text-olive">Want to train in</h3><p className="mt-2 text-sm leading-relaxed text-ink">{profile.researchInterests.emerging.join(", ")}</p></div>
            </div>
            <p className="mt-8 leading-relaxed text-muted">{profile.seekingStatement}</p>
          </section>

          <section aria-labelledby="breeding-h" className="mt-14 rounded-[var(--radius-lg)] bg-lime-soft p-6 md:p-8">
            <h2 id="breeding-h" className="text-xl font-medium text-ink">Exposure to animal breeding</h2>
            <p className="mt-2 text-sm text-muted">Coursework and practical training so far, not a specialisation.</p>
            <ul className="mt-4 space-y-2 text-[0.9375rem] leading-relaxed text-ink">
              {profile.breedingExposure.map((b) => <li key={b} className="flex gap-3"><span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-olive" />{b}</li>)}
            </ul>
          </section>

          <nav aria-label="Further reading" className="mt-14 grid gap-4 sm:grid-cols-3">
            {[["/education/", "Education", "Degrees, grades and coursework"], ["/recognition/", "Recognition", "Scholarship, presentations, certificates"], ["/photography/", "Photography", "Wildlife and nature"]].map(([h, t, d]) => (
              <Link key={h} href={h} className="card card-hover group p-6">
                <span className="text-lg font-medium text-ink">{t} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
                <span className="mt-1 block text-sm text-muted">{d}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
