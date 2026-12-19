import { profile } from "@/content/profile";
import { contact } from "@/content/contact";
import { rich } from "@/lib/rich";
import { education, experience, presentations, projects, publications, recognition, skillGroups, graduateCoursework } from "@/content";
import { languageTests } from "@/content/education";

/**
 * Academic CV rendered from the same structured content as the website.
 * Used by /cv (HTML) and by scripts/generate-cv (PDF via print CSS), so both stay consistent.
 * Excludes: transcript, student ID, date of birth, address, phone numbers and referee contact details.
 */
function Row({ left, right, children }: { left: React.ReactNode; right?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="cv-row break-inside-avoid py-2 print:py-[3pt]">
      <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-6">
        <div className="font-semibold text-ink">{left}</div>
        {right ? <div className="whitespace-nowrap text-sm tabular-nums text-muted print:text-[8.8pt]">{right}</div> : <span />}
      </div>
      {children}
    </div>
  );
}

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="cv-h mt-8 border-b border-forest-900 pb-1 text-[1.35rem] text-ink print:mt-[9pt] print:pb-[1pt] print:text-[12.5pt]">{children}</h2>;
}

export function CvDocument({ siteUrl }: { siteUrl?: string }) {
  const msc = education.find((e) => e.id === "msc")!;
  const bsc = education.find((e) => e.id === "bsc")!;
  const research = [...projects].sort((a, b) => a.order - b.order).filter((p) => p.kind !== "publication-project");
  const shown = experience.filter((e) => e.public !== false);
  const teaching = shown.filter((e) => e.group === "teaching");
  const training = shown.filter((e) => e.group === "training");
  const service = shown.filter((e) => e.group === "mentoring" || e.group === "leadership");
  const inCv = recognition.filter((r) => r.inCv);
  const awards = inCv.filter((r) => ["scholarship", "participation"].includes(r.group));
  const courses = inCv.filter((r) => r.group === "course" || r.group === "skills-certificate");
  const photo = inCv.filter((r) => r.group === "photography");
  const pub = publications[0];
  const ielts = languageTests[0];

  return (
    <article className="cv mx-auto [overflow-wrap:anywhere] max-w-[52rem] bg-white px-6 py-10 text-[0.95rem] leading-relaxed text-ink shadow-sm sm:px-12 sm:py-14 print:max-w-none print:p-0 print:text-[9.4pt] print:leading-[1.38] print:shadow-none">
      <header className="border-b-2 border-forest-900 pb-5 text-center print:pb-3">
        <h1 className=" text-4xl tracking-tight text-ink print:text-[24pt]">{profile.name}</h1>
        <p className="mt-1 text-[1.05rem] text-leaf print:text-[10.5pt]">{profile.designation} · {profile.identity}</p>
        <p className="mt-2 text-sm text-muted print:text-[9pt]">
          {profile.school}, {profile.affiliation}, {profile.location}
          <br />
          <a href={`mailto:${contact.primaryEmail}`} className="text-ink underline decoration-leaf/50 underline-offset-2">{contact.primaryEmail}</a>
          {contact.profiles.filter((p) => p.academic).map((p) => <span key={p.id}> · <a href={p.href} className="text-ink underline decoration-leaf/50 underline-offset-2">{p.href.replace(/^https:\/\/(www\.)?/, "")}</a></span>)}
          {siteUrl && <> · <a href={siteUrl} className="text-ink underline decoration-leaf/50 underline-offset-2">{siteUrl.replace(/^https:\/\//, "")}</a></>}
        </p>
      </header>

      <H>Research interests</H>
      <p className="mt-2">{profile.researchInterests.primary.join(" · ")}. Related: {profile.researchInterests.secondary.join(", ").toLowerCase()}. Developing interests: {profile.researchInterests.emerging.slice(0, 4).join(", ").toLowerCase()}.</p>

      <H>Education</H>
      {[msc, bsc].map((e) => (
        <Row key={e.id} left={<>{e.degree} in {e.field} — {e.institution}, {e.location}</>} right={e.period}>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            <li>{e.grade}{e.id === "msc" ? "; 27 credits earned, all letter-graded courses A; comprehensive examination passed; thesis in progress" : `; ${e.status.toLowerCase()}`}</li>
            {e.id === "msc" && <li>Thesis: <em>{projects[0].title.replace(/\*/g, "")}</em></li>}
            {e.id === "msc" && <li>Selected coursework: {graduateCoursework.filter((c) => c.grade === "A" && !c.title.includes("Seminar")).map((c) => c.title).join("; ")}</li>}
          </ul>
        </Row>
      ))}

      <H>Research experience</H>
      {research.map((p) => (
        <Row key={p.slug} left={rich(p.title)} right={p.kind === "thesis" ? "In progress" : p.period ?? undefined}>
          <p className="text-sm text-muted print:text-[8.8pt]">{[p.kind === "thesis" ? "MSc thesis" : p.kind === "assistantship" ? "Research Assistant" : null, p.institution, p.funding ? `Funded by ${p.funding}` : null].filter(Boolean).join(" · ")}</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            {p.contributions.slice(0, p.kind === "applied" ? 1 : 4).map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Row>
      ))}

      <H>Publications</H>
      <ol className="mt-2 list-decimal pl-5">
        <li className="break-inside-avoid">
          {pub.authors.map((a, i) => (
            <span key={i}>{i === pub.candidateAuthorIndex ? <strong>{a.family}, {a.given[0]}.</strong> : <>{a.family}, {a.given.split(" ").map((g) => g[0] + ".").join(" ")}</>}{i < pub.authors.length - 1 ? ", " : " "}</span>
          ))}
          ({pub.year}). {pub.title}. <em>{pub.journal}</em>, {pub.volume}({pub.issue}), {pub.pages}. <a href={`https://doi.org/${pub.doi}`} className="text-ink underline decoration-leaf/50 underline-offset-2">https://doi.org/{pub.doi}</a>
        </li>
      </ol>

      <H>Conference presentations</H>
      {presentations.map((t) => (
        <Row key={t.id} left={<>{t.format} — {t.event}</>} right={t.date}><p className="text-sm text-muted print:text-[8.8pt]">{t.organiser}, {t.location}</p></Row>
      ))}

      <H>Teaching experience</H>
      {teaching.map((e) => (
        <Row key={e.id} left={<>{e.role} — {e.organisation}</>} right={e.period === "Dates not specified" ? undefined : e.period}>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">{e.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
        </Row>
      ))}

      <H>Research and laboratory skills</H>
      <dl className="mt-2 space-y-1">
        {skillGroups.map((g) => (
          <div key={g.id} className="grid gap-x-4 sm:grid-cols-[11rem_1fr] print:grid-cols-[9.5rem_1fr]">
            <dt className="font-semibold text-ink">{g.title}</dt>
            <dd>{g.items.map((i) => i.name).join("; ")}</dd>
          </div>
        ))}
      </dl>

      <H>Scholarships and awards</H>
      {awards.map((r) => <Row key={r.id} left={r.title} right={r.date}><p className="text-sm text-muted print:text-[8.8pt]">{r.issuer}</p></Row>)}

      <H>Professional training</H>
      {training.map((e) => (
        <Row key={e.id} left={<>{e.role}, {e.unit} — {e.organisation}, {e.location}</>} right={e.period}>
          <p className="text-sm print:text-[9pt]">{e.responsibilities.join("; ")}.</p>
        </Row>
      ))}
      <Row left="Online and technical courses">
        <ul className="mt-1 list-disc space-y-0.5 pl-5">
          {courses.map((r) => <li key={r.id}>{r.title} — {r.issuer} ({r.year}){r.group === "skills-certificate" ? ", grade A+" : ", non-credit"}</li>)}
        </ul>
      </Row>

      <H>Leadership and service</H>
      <ul className="mt-2 list-disc space-y-0.5 pl-5">
        {service.map((e) => (
          <li key={e.id}><span className="font-semibold text-ink">{e.role}</span>, {e.organisation}{e.unit ? ` (${e.unit})` : ""}{e.period.startsWith("During") ? "" : ` — ${e.period}`}</li>
        ))}
      </ul>

      <H>Additional information</H>
      <ul className="mt-2 list-disc space-y-0.5 pl-5">
        <li>English: {ielts.test} overall band {ielts.overall} ({ielts.date}; listening {ielts.bands.listening}, reading {ielts.bands.reading}, speaking {ielts.bands.speaking}, writing {ielts.bands.writing})</li>
        <li>Photography: {photo.map((r) => `${r.title} (${r.year})`).join("; ")}</li>
        <li>Software: R; Microsoft Office</li>
        <li>References available on request.</li>
      </ul>
    </article>
  );
}
