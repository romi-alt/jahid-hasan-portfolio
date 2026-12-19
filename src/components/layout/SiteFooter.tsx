import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { contact } from "@/content/contact";
import { primaryNav, secondaryNav } from "@/lib/navigation";
import { CV_PDF_PATH } from "@/lib/site";
import { Monogram } from "@/components/shared/Monogram";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark mt-auto bg-forest-950 text-on-dark">
      <div className="container-page grid gap-12 pb-14 pt-20 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex min-h-11 items-center gap-3 text-xl font-semibold tracking-[-0.01em] text-white">
            <Monogram className="h-10 w-10" /> {profile.name}
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed">
            {profile.designation}, {profile.school}, {profile.affiliation}, {profile.location}.
          </p>
          <a href={`mailto:${contact.primaryEmail}`} className="mt-6 inline-flex min-h-11 items-center break-all text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime">
            {contact.primaryEmail}
          </a>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          <div>
            <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Portfolio</h2>
            <ul className="mt-4 space-y-1">
              {primaryNav.filter((n) => n.href !== "/education/").map((n) => (
                <li key={n.href}><Link className="inline-flex min-h-9 items-center hover:text-white" href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Record</h2>
            <ul className="mt-4 space-y-1">
              {secondaryNav.map((n) => (<li key={n.href}><Link className="inline-flex min-h-9 items-center hover:text-white" href={n.href}>{n.label}</Link></li>))}
            </ul>
          </div>
          <div>
            <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Elsewhere</h2>
            <ul className="mt-4 space-y-1">
              {contact.profiles.map((p) => (
                <li key={p.id}><a className="inline-flex min-h-9 items-center gap-1 hover:text-white" href={p.href} rel="me noopener" target="_blank">{p.label} <ArrowUpRight aria-hidden className="h-3.5 w-3.5" /><span className="sr-only"> (opens in a new tab)</span></a></li>
              ))}
              <li><a className="inline-flex min-h-9 items-center hover:text-white" href={CV_PDF_PATH} download>CV (PDF)</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-on-dark-muted md:flex-row md:items-center md:justify-between">
          <p>© {year} {profile.name}. Photographs from the personal archive of {profile.name}; scientific illustrations are original renders, not research data.</p>
          <p className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Updated {profile.lastUpdated}</span>
            <span>No tracking or analytics</span>
            <a href="#main" className="inline-flex min-h-11 items-center text-on-dark hover:text-white">Back to top ↑</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
