import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { contact } from "@/content/contact";
import { frameworkNodes, getProject, presentations, publications } from "@/content";
import { journey, researcherFacts, selectedTechniques } from "@/content/highlights";
import { HeroArt } from "@/components/shared/HeroArt";
import { Picture } from "@/components/shared/Picture";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CopyButton } from "@/components/shared/CopyButton";
import { JsonLd } from "@/components/shared/JsonLd";
import { PublicationEntry } from "@/components/publications/PublicationEntry";
import { ResearchOrbit, type OrbitTopic } from "@/components/research/ResearchOrbit";
import { pageMetadata } from "@/lib/metadata";
import { CV_PDF_PATH, PERSON_ID, SITE_URL } from "@/lib/site";

const homeTitle = `${profile.name} | ${profile.identity} Researcher`;
export const metadata: Metadata = {
  ...pageMetadata({
    title: homeTitle,
    description: `${profile.name} is an MSc researcher at Suranaree University of Technology studying how environmental stress shapes gene expression in animals, using RNA-seq in poultry.`,
    path: "/",
    type: "profile",
  }),
  title: { absolute: homeTitle },
};

const thesis = getProject("poultry-liver-transcriptome-heat-stress")!;
const perch = getProject("climbing-perch-gonad-transcriptomics")!;
const goat = getProject("goat-reproductive-biotechnology")!;
const node = (id: string) => frameworkNodes.find((n) => n.id === id)!;

/** Research focus topics, built entirely from research.ts / framework.ts (no new claims). */
const topics: OrbitTopic[] = [
  {
    id: "poultry", label: "Poultry transcriptomics", kicker: "MSc thesis · " + thesis.statusLabel.replace(/ — .*/, ""),
    question: thesis.researchQuestion, contribution: thesis.contributions.slice(1, 5),
    evidence: `${thesis.period} · ${thesis.institution}`, href: `/research/${thesis.slug}/`, linkLabel: "Read about the thesis",
  },
  {
    id: "stress", label: "Environmental stress and gene expression", kicker: "Research theme",
    question: profile.centralQuestion, contribution: [node("environment").text, node("expression").text],
    evidence: "Applied in the MSc thesis and the climbing perch study; methods are listed with evidence on the Experience page.",
    href: "/research/", linkLabel: "See the research framework",
  },
  {
    id: "repro", label: "Reproductive biology", kicker: "Documented laboratory experience",
    question: null, contribution: goat.contributions.slice(0, 4),
    evidence: `${goat.statusLabel.replace(/ — .*/, "")} · Research Assistant, ${goat.institution} · ${goat.period}`,
    href: `/research/${goat.slug}/`, linkLabel: "Read about this work",
  },
  {
    id: "perch", label: "Climbing perch research", kicker: perch.statusLabel,
    question: perch.researchQuestion, contribution: perch.contributions.slice(0, 5),
    evidence: `${perch.period} · ${perch.location}. Results not yet published.`, href: `/research/${perch.slug}/`, linkLabel: "Read about the study",
  },
];

export default function HomePage() {
  const featured = publications[0];
  const talk = presentations[0];
  const facts = researcherFacts();
  const path = journey().slice(0, 6);
  const techniques = selectedTechniques();
  const researchgate = contact.profiles.find((p) => p.id === "researchgate");
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: `${profile.name} — Academic portfolio`, ...(SITE_URL ? { url: `${SITE_URL}/` } : {}), inLanguage: "en-GB" }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", name: profile.name, mainEntity: { "@id": PERSON_ID }, about: { "@id": PERSON_ID } }} />

      {/* ---------------- 01 HERO ---------------- */}
      <section aria-labelledby="hero-title" className="on-dark relative isolate flex min-h-[100svh] overflow-hidden bg-forest-950 text-white md:min-h-[44rem] lg:min-h-[100svh]">
        <div aria-hidden className="absolute inset-0 -z-20">
          <HeroArt className="hero-drift block h-full w-full" imgClassName="h-full w-full object-cover object-[50%_0%] md:object-[72%_50%]" />
        </div>
        <div aria-hidden className="hero-scrim absolute inset-0 -z-10" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
          <span className="float-a absolute right-[18%] top-[30%] h-2 w-2 rounded-full bg-lime/60 blur-[1px]" />
          <span className="float-b absolute right-[34%] top-[62%] h-1.5 w-1.5 rounded-full bg-lime/50" />
          <span className="float-c absolute right-[8%] top-[48%] h-3 w-3 rounded-full bg-lime-bright/30 blur-[2px]" />
        </div>
        <div className="container-page relative flex flex-col justify-end pb-12 pt-32 md:justify-center md:pb-24 lg:pt-36">
          <div className="max-w-[40rem] lg:max-w-[45%]">
            <p className="label">{profile.identity}</p>
            <h1 id="hero-title" className="mt-6 text-hero font-light tracking-[-0.045em] text-white">{profile.name}</h1>
            <p className="lead mt-6 max-w-[34rem] text-white">{profile.heroStatement}</p>
            <p className="mt-5 max-w-[34rem] text-[1.0625rem] leading-relaxed text-on-dark">{profile.heroSupport}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/research/" className="btn btn-lime">Explore research <ArrowUpRight aria-hidden className="arrow-ne h-4 w-4" /></Link>
              <a href={CV_PDF_PATH} download className="btn btn-outline-light">Download CV <ArrowDown aria-hidden className="arrow-down h-4 w-4" /></a>
            </div>
          </div>
        </div>
        <p className="absolute bottom-4 right-5 hidden text-[0.75rem] text-on-dark-muted md:block">Illustration · original render of DNA, not research data</p>
      </section>

      {/* ---------------- 02 MEET THE RESEARCHER ---------------- */}
      <section aria-labelledby="meet-title" className="overflow-x-clip bg-white py-24 md:py-32">
        <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="relative mx-auto w-full max-w-[min(26rem,100%)] min-w-0 lg:col-span-5">
            <div aria-hidden className="ring-ticks absolute -inset-[7%] rounded-full" />
            <div aria-hidden className="absolute -inset-[2.5%] rounded-full border border-line" />
            <Picture id="portrait-field" sizes="(min-width: 1024px) 26rem, 80vw" aspect="1 / 1" className="!rounded-full" imgClassName="object-[42%_30%]" alt="Jahid Hasan holding a lamb in a rice field in Bangladesh" />
          </div>
          <div className="min-w-0 lg:col-span-7">
            <SectionHeading eyebrow="Meet the researcher" id="meet-title" title="From animal husbandry to the molecular basis of adaptation" />
            <div className="measure mt-7 space-y-4 text-[1.0625rem] leading-relaxed text-ink">
              {profile.bioShort.map((p) => <p key={p}>{p}</p>)}
            </div>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="bg-paper p-5">
                  <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-subtle">{f.label}</dt>
                  <dd className="mt-2 font-medium leading-snug text-ink">{f.value}<span className="mt-1 block text-sm font-normal text-muted">{f.note}</span></dd>
                </div>
              ))}
            </dl>
            <Link href="/about/" className="link-arrow mt-8 text-leaf">More about Jahid <ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* ---------------- 03 RESEARCH FOCUS ---------------- */}
      <section aria-labelledby="focus-title" className="border-y border-line bg-paper py-24 md:py-32">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Research focus" id="focus-title" title="How environment is written into gene expression" intro="Select a topic to see the question, my part in the work and the record behind it." />
            <Link href="/research/" className="btn btn-dark">All research <ArrowUpRight aria-hidden className="arrow-ne h-4 w-4" /></Link>
          </div>
          <div className="mt-16"><ResearchOrbit topics={topics} /></div>
        </div>
      </section>

      {/* ---------------- 04 PUBLICATIONS ---------------- */}
      <section aria-labelledby="pub-title" className="bg-white py-24 md:py-32">
        <div className="container-page">
          <SectionHeading eyebrow="Publications" id="pub-title" title="Peer-reviewed output" intro="One co-authored journal article to date; MSc results will be listed once published." />
          <div className="card mt-12 p-6 md:p-10 lg:p-12"><PublicationEntry pub={featured} featured /></div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-[var(--radius-lg)] bg-paper p-6 md:p-7">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-subtle">Conference presentation · {talk.year}</p>
              <p className="mt-2 text-lg font-medium text-ink">{talk.format}, TSB2026 International Conference</p>
              <p className="mt-1 text-muted">{talk.organiser}, {talk.location} · {talk.date}</p>
            </div>
            <div className="rounded-[var(--radius-lg)] bg-paper p-6 md:p-7">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-subtle">In progress</p>
              <p className="mt-2 text-muted">The MSc thesis and the climbing perch study are described on the research pages and are not listed as publications.</p>
              <Link href="/publications/" className="link-arrow mt-3 text-leaf">Publications and presentations <ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 05 ACADEMIC JOURNEY ---------------- */}
      <section aria-labelledby="journey-title" className="border-y border-line bg-paper py-24 md:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading eyebrow="Academic journey" id="journey-title" title="Education and research experience" />
            <ol className="mt-10 border-l border-line-strong">
              {path.map((j, i) => (
                <li key={j.title + j.when} className="relative pb-7 pl-7 last:pb-0">
                  <span aria-hidden className={`absolute -left-[5px] top-[0.4rem] h-[9px] w-[9px] rounded-full ${i === 0 ? "bg-leaf" : "border border-line-strong bg-white"}`} />
                  <p className="meta font-semibold tabular-nums">{j.when} · {j.kind}</p>
                  <p className="mt-1 text-lg font-medium leading-snug text-ink">{j.title}</p>
                  <p className="text-muted">{j.where}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
              <Link href="/education/" className="link-arrow text-leaf">Education and coursework <ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
              <Link href="/experience/" className="link-arrow text-leaf">Full experience <ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="space-y-6 lg:col-span-6 lg:pt-24">
            <div className="card p-7 md:p-8">
              <h3 className="text-xl font-medium tracking-[-0.015em] text-ink">Selected techniques</h3>
              <ul className="mt-5 flex flex-wrap gap-2">{techniques.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
              <Link href="/experience/#competencies" className="link-arrow mt-6 text-sm text-leaf">Every technique with its evidence <ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
            </div>
            <div className="card p-7 md:p-8">
              <h3 className="text-xl font-medium tracking-[-0.015em] text-ink">Exposure to animal breeding</h3>
              <p className="mt-2 text-sm text-muted">Training and coursework, not a research specialism.</p>
              <ul className="mt-4 space-y-2.5 leading-relaxed text-ink">
                {profile.breedingExposure.map((b) => (<li key={b} className="flex gap-3"><span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-olive" />{b}</li>))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 06 FUTURE RESEARCH AND CONTACT ---------------- */}
      <section aria-labelledby="future-title" className="bg-lime-soft py-24 md:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading eyebrow="Looking ahead" id="future-title" title="Doctoral research interests" />
            <p className="measure mt-7 text-[1.0625rem] leading-relaxed text-ink">{profile.futureDirection}</p>
            <p className="measure mt-4 text-[1.0625rem] leading-relaxed text-ink">{profile.seekingStatement}</p>
            <div className="mt-8">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-olive">Areas I want to train in</p>
              <ul className="mt-3 flex flex-wrap gap-2">{profile.researchInterests.emerging.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
            </div>
          </div>
          <div className="on-dark rounded-[var(--radius-xl)] bg-forest-900 p-8 text-white md:p-11 min-w-0 lg:col-span-6">
            <p className="label">Contact</p>
            <h2 className="mt-5 text-[clamp(1.7rem,1.3rem+1.3vw,2.4rem)] font-light leading-tight tracking-[-0.03em]">Discuss doctoral research or collaboration</h2>
            <a href={`mailto:${contact.primaryEmail}`} className="mt-7 inline-flex min-h-11 items-center break-all text-xl text-lime underline decoration-lime/40 underline-offset-[6px] hover:decoration-lime md:text-2xl">{contact.primaryEmail}</a>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${contact.primaryEmail}`} className="btn btn-lime"><Mail aria-hidden className="h-4 w-4" /> Write to me</a>
              <a href={CV_PDF_PATH} download className="btn btn-outline-light">Academic CV <ArrowDown aria-hidden className="arrow-down h-4 w-4" /></a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-1 border-t border-white/12 pt-6 text-sm font-medium text-on-dark">
              <CopyButton text={contact.primaryEmail} label="Copy email address" copiedLabel="Email address copied" className="action hover:text-white" />
              {researchgate && <a href={researchgate.href} target="_blank" rel="me noopener" className="action hover:text-white">ResearchGate <ArrowUpRight aria-hidden className="h-4 w-4" /><span className="sr-only"> (opens in a new tab)</span></a>}
              <Link href="/contact/" className="action hover:text-white">More contact options →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
