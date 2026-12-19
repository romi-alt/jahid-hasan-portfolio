import type { Metadata } from "next";
import Link from "next/link";
import { experience, images, projects, graduateCoursework, presentations, skillGroups } from "@/content";
import { experienceGroups } from "@/content/experience";
import { PageHeader } from "@/components/shared/PageHeader";
import { Gallery } from "@/components/gallery/Gallery";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/metadata";
import type { Experience } from "@/lib/content-validation";

export const metadata: Metadata = pageMetadata({
  title: "Experience",
  description: "Research, teaching, laboratory training, technical competencies and mentoring experience of Jahid Hasan.",
  path: "/experience/",
});

const galleryIds = ["lab-bench-pipetting", "lab-microscopy-1", "lab-microscopy-2", "lab-molecular-bench", "repro-group-session", "repro-ovary-processing", "repro-goat-ovaries", "repro-microscope-field", "animal-goat-handling", "animal-sheep-pen"];
const leadershipGallery = ["youth-challenge-group", "youth-challenge-workshop", "youth-challenge-mentors", "youth-challenge-pair"];

function evidenceLink(ev: string) {
  const p = projects.find((x) => x.slug === ev);
  if (p) return <Link key={ev} href={`/research/${p.slug}/`} className="link-text">{p.shortTitle}</Link>;
  const e = experience.find((x) => x.id === ev);
  if (e) return <a key={ev} href={`#${e.id}`} className="link-text">{e.role}, {e.organisation}</a>;
  const c = graduateCoursework.find((x) => x.code === ev);
  if (c) return <Link key={ev} href="/education/#coursework" className="link-text">Course: {c.title}</Link>;
  const t = presentations.find((x) => x.id === ev);
  if (t) return <Link key={ev} href="/publications/" className="link-text">TSB2026 presentation</Link>;
  return <span key={ev}>Listed in CV</span>;
}

function Entry({ e }: { e: Experience }) {
  return (
    <li id={e.id} className="grid scroll-mt-28 gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-4">
        <p className="meta tabular-nums">{e.period}</p>
        {e.current && <p className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-leaf"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-leaf" />Current</p>}
      </div>
      <div className="md:col-span-8">
        <h3 className="text-[1.45rem] font-normal tracking-[-0.02em] text-ink">{e.role}</h3>
        <p className="mt-1 text-ink">{e.organisation}{e.unit ? `, ${e.unit}` : ""}</p>
        {e.location && <p className="text-sm text-muted">{e.location}</p>}
        {e.summary && <p className="mt-4 max-w-2xl leading-relaxed text-ink">{e.summary}</p>}
        {e.responsibilities.length > 0 && (
          <ul className="mt-4 space-y-1.5 leading-relaxed text-ink">
            {e.responsibilities.map((r) => (<li key={r} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-leaf" />{r}</li>))}
          </ul>
        )}
        {e.relatedProjects.length > 0 && (
          <p className="mt-4 text-sm text-muted">Related: {e.relatedProjects.map((s, i) => {
            const p = projects.find((x) => x.slug === s)!;
            return <span key={s}>{i > 0 && " · "}<Link href={`/research/${s}/`} className="link-text">{p.shortTitle}</Link></span>;
          })}</p>
        )}
      </div>
    </li>
  );
}

function GalleryDisclosure({ title, text, ids, label, masonry }: { title: string; text?: string; ids: string[]; label: string; masonry?: boolean }) {
  return (
    <details className="group mt-10 rounded-[var(--radius-lg)] border border-line bg-white">
      <summary className="action flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-medium text-ink">
        <span>{title} <span className="text-muted">({ids.length} photographs)</span></span>
        <span aria-hidden className="text-leaf transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="border-t border-line px-6 pb-6 pt-5">
        {text && <p className="mb-6 max-w-2xl text-sm text-muted">{text}</p>}
        <Gallery items={ids.map((id) => images[id])} label={label} layout={masonry ? "masonry" : undefined} />
      </div>
    </details>
  );
}

export default function ExperiencePage() {
  const visible = experience.filter((e) => e.public !== false);
  const sections = experienceGroups.map((g) => ({ ...g, items: visible.filter((e) => (g.groups as readonly string[]).includes(e.group)) })).filter((g) => g.items.length > 0);
  const nav: [string, string][] = sections.map((s) => [s.id, s.title]);
  nav.splice(3, 0, ["competencies", "Technical competencies"]);
  const num = (id: string) => String(nav.findIndex(([h]) => h === id) + 1).padStart(2, "0");
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Experience", path: "/experience/" }])} />
      <PageHeader eyebrow="Experience" title="Research, teaching and laboratory experience"
        intro="Positions, training and responsibilities, newest first within each area. Dates are as recorded in my CV and original records.">
        <nav aria-label="On this page" className="mt-8">
          <ul className="flex flex-wrap gap-2 text-sm font-medium">
            {nav.map(([h, l]) => (
              <li key={h}><a href={`#${h}`} className="action inline-flex items-center rounded-full border border-white/20 px-3.5 py-1.5 text-white/90 hover:border-lime hover:text-lime"><span className="mr-2 tabular-nums text-lime">{num(h)}</span>{l}</a></li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <div className="container-page">
        {sections.map((g) => (
          <div key={g.id}>
            <section id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-24 py-14">
              <p className="label">{num(g.id)}</p>
              <h2 id={`${g.id}-h`} className="title mt-4">{g.title}</h2>
              <ol className="mt-8 border-b border-line">{g.items.map((e) => <Entry key={e.id} e={e} />)}</ol>
              {g.id === "training" && (
                <GalleryDisclosure title="In the laboratory and on the farm" ids={galleryIds} label="Laboratory and farm photographs" masonry
                  text="Photographs from laboratory sessions and animal work during my undergraduate studies and research assistantship. Select an image to enlarge it." />
              )}
              {g.id === "leadership" && (
                <GalleryDisclosure title="imaGen Ventures Youth Challenge 2023" ids={leadershipGallery} label="Youth Challenge photographs" />
              )}
            </section>
            {g.id === "training" && <Competencies n={num("competencies")} />}
          </div>
        ))}
      </div>
    </>
  );
}

function Competencies({ n }: { n: string }) {
  return (
    <section id="competencies" aria-labelledby="competencies-h" className="scroll-mt-24 border-t border-line py-14">
      <p className="label">{n}</p>
      <h2 id="competencies-h" className="title mt-4">Technical competencies</h2>
      <p className="measure mt-4 text-muted">Methods grouped by area, each group followed by the projects, roles and courses where I used them. I have not rated my proficiency; the evidence is the better guide.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {skillGroups.map((g) => {
          const evidence = [...new Set(g.items.flatMap((it) => it.evidence))];
          return (
            <div key={g.id} className="card p-6 md:p-8">
              <h3 className="text-xl font-medium text-ink">{g.title}</h3>
              <p className="mt-2 text-sm text-muted">{g.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((it) => <li key={it.name} className="chip">{it.name}</li>)}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-muted"><span className="font-medium text-ink">Used in: </span>{evidence.map((ev, i) => <span key={ev}>{i > 0 && " · "}{evidenceLink(ev)}</span>)}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
