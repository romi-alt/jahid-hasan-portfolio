import type { Metadata } from "next";
import Link from "next/link";
import { education, graduateCoursework } from "@/content";
import { courseworkTermNote, languageTests } from "@/content/education";
import { profile } from "@/content/profile";
import { PageHeader } from "@/components/shared/PageHeader";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Education",
  description: "Education of Jahid Hasan: MSc in Animal Technology and Innovation at Suranaree University of Technology (GPA 4.00, in progress) and BSc in Animal Husbandry at Patuakhali Science and Technology University.",
  path: "/education/",
});

export default function EducationPage() {
  const higher = education.filter((e) => e.level !== "secondary");
  const school = education.filter((e) => e.level === "secondary");
  const credits = graduateCoursework.filter((c) => c.grade === "A").reduce((s, c) => s + (c.credits ?? 0), 0);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Education", path: "/education/" }])} />
      <PageHeader eyebrow="Education" title="Academic background" intro="Graduate training in molecular and quantitative animal science, built on an undergraduate degree in animal husbandry." />
      <div className="container-page py-16 md:py-20">
        <section aria-labelledby="degrees">
          <h2 id="degrees" className="sr-only">Degrees</h2>
          <ol className="space-y-0">
            {higher.map((e) => (
              <li key={e.id} className="grid gap-6 border-t-2 border-forest-900 py-10 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-4">
                  <p className="meta tabular-nums">{e.period}</p>
                  <p className="mt-3 text-sm font-semibold text-leaf">{e.status}</p>
                </div>
                <div className="md:col-span-8">
                  <h3 className=" text-3xl leading-tight text-ink">{e.degree} in {e.field}</h3>
                  <p className="mt-2 text-lg text-ink">{e.institution}, {e.location}</p>
                  {e.grade && <p className="chip chip-lime mt-4 !text-sm font-semibold">{e.grade}</p>}
                  {e.notes.length > 0 && (
                    <ul className="mt-5 space-y-2 leading-relaxed text-ink">
                      {e.notes.map((n) => (<li key={n} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-leaf" />{n}</li>))}
                    </ul>
                  )}
                  {e.id === "msc" && (
                    <p className="mt-5 text-sm"><Link className="link-text" href="/research/poultry-liver-transcriptome-heat-stress/">About the thesis project</Link></p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="coursework" aria-labelledby="coursework-h" className="mt-10 scroll-mt-24 border-t border-line pt-12">
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <h2 id="coursework-h" className=" text-3xl text-ink">Graduate coursework</h2>
              <p className="mt-4 leading-relaxed text-muted">Suranaree University of Technology. {credits} credits of letter-graded coursework, all graded A; seminars completed; comprehensive examination passed. Source: official transcript, August 2026.</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{courseworkTermNote}</p>
            </div>
            <div className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf md:col-span-8" role="region" aria-label="Coursework table (scrollable)" tabIndex={0}>
              <table className="w-full min-w-[32rem] border-collapse text-left text-[0.9375rem]">
                <caption className="sr-only">Graduate courses with credits and grades</caption>
                <thead>
                  <tr className="border-b-2 border-forest-900 text-xs uppercase tracking-[0.1em] text-muted">
                    <th scope="col" className="py-3 pr-4 font-semibold">Course</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Credits</th>
                    <th scope="col" className="py-3 font-semibold">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {graduateCoursework.map((c) => (
                    <tr key={c.code + c.title} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-normal text-ink">{c.title}<span className="block text-xs text-muted">{c.code} · {c.term}</span></th>
                      <td className="py-3 pr-4 tabular-nums text-ink">{c.credits ?? "—"}</td>
                      <td className="py-3 text-ink">{c.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section aria-labelledby="interests-h" className="mt-16 grid gap-6 border-t border-line pt-12 md:grid-cols-12 md:gap-10">
          <h2 id="interests-h" className=" text-3xl text-ink md:col-span-4">Research interests</h2>
          <div className="space-y-4 md:col-span-8">
            <p><span className="label label-plain !text-muted">Current</span><br />{profile.researchInterests.primary.join(" · ")}</p>
            <p><span className="label label-plain !text-muted">Related</span><br />{profile.researchInterests.secondary.join(" · ")}</p>
            <p><span className="label label-plain !text-olive">Emerging — for future training</span><br />{profile.researchInterests.emerging.join(" · ")}</p>
          </div>
        </section>

        <section aria-labelledby="other-h" className="mt-16 grid gap-6 border-t border-line pt-12 md:grid-cols-12 md:gap-10">
          <h2 id="other-h" className=" text-3xl text-ink md:col-span-4">Secondary education and English</h2>
          <div className="md:col-span-8">
            <ul className="divide-y divide-line">
              {school.map((e) => (
                <li key={e.id} className="flex flex-wrap justify-between gap-2 py-3">
                  <span className="text-ink">{e.degree}, {e.institution}</span>
                  <span className="text-muted">{e.period} · {e.grade}</span>
                </li>
              ))}
              {languageTests.map((t) => (
                <li key={t.test} className="flex flex-wrap justify-between gap-2 py-3">
                  <span className="text-ink">{t.test} — overall band {t.overall}</span>
                  <span className="text-muted">Test date {t.date} · L {t.bands.listening} · R {t.bands.reading} · S {t.bands.speaking} · W {t.bands.writing}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
