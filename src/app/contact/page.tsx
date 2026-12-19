import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, Mail } from "lucide-react";
import { contact } from "@/content/contact";
import { profile } from "@/content/profile";
import { PageHeader } from "@/components/shared/PageHeader";
import { CopyButton } from "@/components/shared/CopyButton";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/metadata";
import { CV_PDF_PATH } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contact Jahid Hasan about transcriptomics, gene expression, environmental stress and doctoral research opportunities.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Contact", path: "/contact/" }])} />
      <PageHeader eyebrow="Contact" title="Research and collaboration" intro="I welcome conversations about transcriptomics, gene expression under environmental stress, and opportunities for doctoral research." />
      <div className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-12">
        <section aria-labelledby="email-h" className="lg:col-span-7">
          <h2 id="email-h" className="label label-plain !text-muted">Email</h2>
          <a href={`mailto:${contact.primaryEmail}`} className="mt-4 inline-flex items-center gap-3 break-all text-3xl text-ink underline decoration-leaf/40 underline-offset-[6px] hover:decoration-leaf md:text-4xl">
            <Mail aria-hidden className="hidden h-7 w-7 shrink-0 text-leaf sm:block" />{contact.primaryEmail}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${contact.primaryEmail}`} className="btn btn-dark">Write an email</a>
            <CopyButton text={contact.primaryEmail} label="Copy address" copiedLabel="Address copied" className="btn btn-outline" />
          </div>
          <p className="mt-10 max-w-xl leading-relaxed text-muted">{profile.seekingStatement}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">When writing about a position, it helps me to know the project, the lab and the expected start date.</p>
        </section>
        <aside className="space-y-10 lg:col-span-5">
          <section aria-labelledby="profiles-h">
            <h2 id="profiles-h" className="label label-plain !text-muted">Profiles</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {contact.profiles.map((p) => (
                <li key={p.id}>
                  <a href={p.href} target="_blank" rel="me noopener" className="flex items-center justify-between py-4 text-ink hover:text-leaf">
                    <span><span className="block font-medium">{p.label}</span><span className="text-sm text-muted">{p.academic ? "Research profile" : "Photography"}</span></span>
                    <ArrowUpRight aria-hidden className="h-5 w-5" /><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="cv-h">
            <h2 id="cv-h" className="label label-plain !text-muted">Curriculum vitae</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={CV_PDF_PATH} download className="btn btn-outline"><ArrowDownToLine aria-hidden className="h-4 w-4" /> PDF</a>
              <Link href="/cv/" className="btn btn-outline">Read online</Link>
            </div>
          </section>
          <section aria-labelledby="loc-h">
            <h2 id="loc-h" className="label label-plain !text-muted">Location</h2>
            <p className="mt-4 text-ink">{profile.school}<br />{profile.affiliation}<br />{profile.location}</p>
          </section>
        </aside>
      </div>
    </>
  );
}
