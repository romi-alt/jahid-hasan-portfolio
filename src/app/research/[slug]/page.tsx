import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProject, images, projects, publications } from "@/content";
import { contact } from "@/content/contact";
import { PageHeader } from "@/components/shared/PageHeader";
import { Picture } from "@/components/shared/Picture";
import { Gallery } from "@/components/gallery/Gallery";
import { StatusLabel } from "@/components/research/StatusLabel";
import { ProjectTeaser } from "@/components/research/ProjectTeaser";
import { PublicationEntry } from "@/components/publications/PublicationEntry";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/metadata";
import { plain, rich } from "@/lib/rich";
import { PERSON_ID } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const image = p.heroImage ? images[p.heroImage].srcSet.at(-1)?.src : undefined;
  return pageMetadata({ title: plain(p.shortTitle), description: plain(p.summary), path: `/research/${p.slug}/`, type: "article", image });
}

function Section({ title, children, id }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10">
      <h2 id={id} className=" text-2xl text-ink md:col-span-4">{title}</h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

const skillName = (id: string) => {
  const map: Record<string, string> = {
    "rna-seq": "RNA-seq processing", dge: "Differential expression", "go-kegg": "GO / KEGG enrichment", qpcr: "qPCR",
    "rna-extraction": "RNA extraction", r: "R", histology: "Histology", "gonadal-sampling": "Gonadal sampling",
    "reproductive-tissue": "Reproductive tissue handling", microscopy: "Microscopy", "semen-evaluation": "Semen evaluation",
    "small-ruminant": "Small-ruminant management", "survey-research": "Survey research", "dairy-processing": "Dairy product formulation",
  };
  return map[id] ?? id;
};

/** RNA-seq workflow of the thesis, restating the methods listed in research.ts (audit AUD-008: a methods figure, no data). */
const workflow = [
  { step: "Read quality control", tools: "FastQC, MultiQC" },
  { step: "Alignment and file processing", tools: "HISAT2 to the chicken reference genome; SAMtools" },
  { step: "Gene-level counts", tools: "featureCounts" },
  { step: "Differential expression", tools: "R" },
  { step: "Functional interpretation", tools: "Gene Ontology and KEGG enrichment" },
  { step: "Candidate genes", tools: "Selection for validation" },
  { step: "Laboratory validation", tools: "RNA extraction, cDNA synthesis, qPCR" },
  { step: "Interpretation", tools: "Maternal treatment and offspring heat-stress response" },
];

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const pubs = publications.filter((x) => p.publications.includes(x.id));
  const related = projects.filter((x) => p.relatedProjects.includes(x.slug));
  const gallery = p.gallery.map((id) => images[id]);

  const facts: [string, string | null][] = [
    ["Status", p.statusLabel],
    ["Institution", p.institution],
    ["Location", p.location],
    ["Period", p.period],
    ["Funding", p.funding],
    ["Supervision", p.supervisor],
  ];

  return (
    <article>
      <JsonLd data={breadcrumbLd([{ name: "Research", path: "/research/" }, { name: plain(p.shortTitle), path: `/research/${p.slug}/` }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ResearchProject", name: plain(p.title), description: plain(p.summary), ...(p.funding ? { funder: { "@type": "Organization", name: p.funding } } : {}), ...(p.institution ? { parentOrganization: { "@type": "CollegeOrUniversity", name: p.institution } } : {}), member: { "@id": PERSON_ID } }} />
      <PageHeader eyebrow={p.shortTitle} crumbs={[{ href: "/research/", label: "Research" }]} title={p.title}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <StatusLabel status={p.status} label={p.statusLabel} />
          <span className="meta">{p.category}</span>
        </div>
      </PageHeader>

      <div className="container-page py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <dl className="card grid h-fit gap-x-6 gap-y-5 p-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {facts.filter(([, v]) => v).map(([k, v]) => (
              <div key={k}><dt className="label label-plain !text-muted">{k}</dt><dd className="mt-1 text-ink">{v}</dd></div>
            ))}
            <div>
              <dt className="label label-plain !text-muted">Themes</dt>
              <dd className="mt-1 text-ink">{p.themes.join(" · ")}</dd>
            </div>
          </dl>
          <div className="lg:col-span-8">
            {p.heroImage && (
              <figure className="mb-10">
                <Picture id={p.heroImage} priority sizes="(min-width: 1024px) 60vw, 100vw" aspect="16 / 9" className="!rounded-[var(--radius-lg)]" />
                <figcaption className="meta mt-3">{images[p.heroImage].caption}</figcaption>
              </figure>
            )}
            <div className="prose-academic">
              {p.overview.map((para, i) => <p key={i}>{rich(para)}</p>)}
            </div>
          </div>
        </div>

        <div className="mt-16">
          {p.researchQuestion && (
            <Section title="Research question" id="question">
              <p className=" text-2xl italic leading-snug text-ink">{p.researchQuestion}</p>
            </Section>
          )}
          {p.background.length > 0 && (
            <Section title="Background and motivation" id="background">
              <div className="prose-academic">{p.background.map((b, i) => <p key={i}>{b}</p>)}</div>
            </Section>
          )}
          <Section title="My contribution" id="contribution">
            <ul className="space-y-2.5 text-[1.0625rem] leading-relaxed">
              {p.contributions.map((c) => (<li key={c} className="flex gap-3"><span aria-hidden className="mt-[0.75em] h-px w-4 shrink-0 bg-leaf" />{c}</li>))}
            </ul>
          </Section>
          {p.kind === "thesis" && (
            <Section title="Analysis workflow" id="workflow">
              <figure className="m-0">
                <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {workflow.map((w, i) => (
                    <li key={w.step} className="card p-5">
                      <p className="text-sm font-semibold tabular-nums text-leaf">{String(i + 1).padStart(2, "0")}</p>
                      <p className="mt-2 font-medium text-ink">{w.step}</p>
                      <p className="mt-1 text-sm text-muted">{w.tools}</p>
                    </li>
                  ))}
                </ol>
                <figcaption className="meta mt-4 leading-relaxed">Methods only: the steps and tools of my analysis, as described in this page&apos;s methods. It shows no data or results.</figcaption>
              </figure>
            </Section>
          )}
          {p.methods.length > 0 && (
            <Section title="Methods and competencies" id="methods">
              <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {p.methods.map((m) => (<li key={m} className="border-b border-line pb-2.5 text-ink">{m}</li>))}
              </ul>
              <p className="mt-6 text-sm text-muted">
                Related competencies: {p.skills.map(skillName).join(", ")}. <Link href="/experience/#competencies" className="link-text">All competencies</Link>
              </p>
            </Section>
          )}
          {p.significance.length > 0 && (
            <Section title="Scientific significance" id="significance">
              <div className="prose-academic">{p.significance.map((s, i) => <p key={i}>{s}</p>)}</div>
            </Section>
          )}
          {(p.approvedFindings.length > 0 || p.findingsNote) && (
            <Section title={p.approvedFindings.length ? "Published findings" : "Findings"} id="findings">
              {p.approvedFindings.length > 0 ? (
                <div className="prose-academic">{p.approvedFindings.map((f, i) => <p key={i}>{f}</p>)}</div>
              ) : (
                <p className="rounded-[var(--radius-md)] border-l-4 border-olive bg-lime-soft px-5 py-4 leading-relaxed text-ink">{p.findingsNote}</p>
              )}
            </Section>
          )}
          {gallery.length > 1 && (
            <Section title="Photographs" id="photos">
              <Gallery items={gallery} label={`Photographs from ${p.shortTitle}`} sizes="(min-width: 1024px) 22vw, 50vw" />
            </Section>
          )}
          {pubs.length > 0 && (
            <Section title="Related publication" id="pubs">
              <div className="space-y-12">{pubs.map((x) => <PublicationEntry key={x.id} pub={x} showRelated={false} headingLevel="h3" />)}</div>
            </Section>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="border-t border-line bg-white py-16">
          <div className="container-page">
            <h2 id="related" className=" text-3xl text-ink">Related research</h2>
            <div className="mt-10 grid gap-12 md:grid-cols-2">
              {related.map((r) => <ProjectTeaser key={r.slug} project={r} withImage />)}
            </div>
          </div>
        </section>
      )}

      <section className="on-dark bg-forest-900 py-16 text-white">
        <div className="container-page flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-2xl font-light leading-snug tracking-[-0.02em]">Questions about this work, or interested in discussing related doctoral research?</p>
          <div className="flex flex-wrap gap-4">
            <a href={`mailto:${contact.primaryEmail}?subject=${encodeURIComponent(`About: ${p.shortTitle}`)}`} className="btn btn-lime">Email Jahid</a>
            <Link href="/research/" className="btn btn-outline-light"><ArrowLeft aria-hidden className="h-4 w-4" /> All research</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
