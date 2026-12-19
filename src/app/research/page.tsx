import type { Metadata } from "next";
import Link from "next/link";
import { sortedProjects } from "@/content";
import { ResearchFramework } from "@/components/research/ResearchFramework";
import { profile } from "@/content/profile";
import { PageHeader } from "@/components/shared/PageHeader";
import { Picture } from "@/components/shared/Picture";
import { StatusLabel } from "@/components/research/StatusLabel";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/metadata";
import { rich } from "@/lib/rich";

export const metadata: Metadata = pageMetadata({
  title: "Research",
  description: "Research projects by Jahid Hasan: poultry liver transcriptomics under maternal heat stress, gonadal transcriptomics in climbing perch, goat reproductive biotechnology, livestock economics and dairy innovation.",
  path: "/research/",
});

export default function ResearchPage() {
  const projects = sortedProjects();
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Research", path: "/research/" }])} />
      <PageHeader eyebrow="Research" title="Gene expression, environment and reproduction in animals" intro={`${profile.centralQuestion} The projects below are where I have started to work on that question — from bench and farm to RNA-seq data.`} />

      <section aria-labelledby="themes" className="border-b border-line bg-paper">
        <div className="container-page grid gap-8 py-12 md:grid-cols-3">
          <h2 id="themes" className="sr-only">Research identity</h2>
          {([
            ["Primary focus", profile.researchInterests.primary],
            ["Related areas", profile.researchInterests.secondary],
            ["Areas I want to train in (not yet practised)", profile.researchInterests.emerging],
          ] as const).map(([title, items]) => (
            <div key={title}>
              <h3 className="label label-plain !text-muted">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink">{items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="framework-h" className="border-b border-line bg-white py-16 md:py-24">
        <div className="container-page">
          <p className="label label-plain">Research framework</p>
          <h2 id="framework-h" className="title mt-5 max-w-3xl">From environment to gene expression to reproductive biology</h2>
          <div className="mt-12"><ResearchFramework headingId="framework-h" /></div>
        </div>
      </section>

      <section aria-labelledby="approaches-h" className="border-b border-line py-14 md:py-16">
        <div className="container-page grid gap-6 md:grid-cols-12 md:items-center">
          <h2 id="approaches-h" className="text-2xl font-normal tracking-[-0.02em] text-ink md:col-span-4">How I work</h2>
          <p className="leading-relaxed text-muted md:col-span-8">Laboratory work from tissue to qPCR validation, a command-line RNA-seq workflow from raw reads to pathway interpretation, and hands-on reproductive work in livestock and fish. Each method is listed with the project or role where I used it on the <Link href="/experience/#competencies" className="link-text">Experience page</Link>.</p>
        </div>
      </section>

      <section aria-labelledby="projects-h" className="py-16 md:py-24">
        <div className="container-page"><p className="label label-plain">Projects</p><h2 id="projects-h" className="title mt-5 mb-10">Research projects</h2></div>
        <ol className="container-page divide-y divide-line border-y border-line">
          {projects.map((p, i) => (
            <li key={p.slug} className="group relative grid gap-8 py-12 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-1">
                <span aria-hidden className=" text-4xl text-subtle transition-colors group-hover:text-leaf">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className={p.heroImage ? "md:col-span-7" : "md:col-span-9"}>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusLabel status={p.status} label={p.statusLabel} />
                  {p.period && <span className="meta">{p.period}</span>}
                </div>
                <p className="meta mt-4">{p.category}</p>
                <h3 className="mt-2 text-[1.5rem] font-normal leading-tight tracking-[-0.02em] text-ink md:text-[1.9rem]">
                  <Link href={`/research/${p.slug}/`} className="after:absolute after:inset-0 group-hover:text-leaf">{rich(p.title)}</Link>
                </h3>
                <p className="measure mt-4 leading-relaxed text-muted">{rich(p.summary)}</p>
                <dl className="mt-6 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                  {p.institution && (<div><dt className="text-muted">Institution</dt><dd className="text-ink">{p.institution}</dd></div>)}
                </dl>
                <p className="mt-6 text-sm font-semibold text-leaf">Read about this project →</p>
              </div>
              {p.heroImage && (
                <div className="md:col-span-4">
                  <Picture id={p.heroImage} sizes="(min-width: 768px) 30vw, 100vw" aspect="4 / 3" className="!rounded-[var(--radius-lg)]" imgClassName="transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
