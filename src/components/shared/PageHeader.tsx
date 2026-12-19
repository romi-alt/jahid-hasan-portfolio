import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { HeroArt } from "./HeroArt";

type Crumb = { href: string; label: string };
type Props = { eyebrow: string; title: React.ReactNode; intro?: string; crumbs?: Crumb[]; children?: React.ReactNode };

/** Dark band that opens every inner page: breadcrumb, label, title, intro; the DNA illustration fades in on the right. */
export function PageHeader({ eyebrow, title, intro, crumbs = [], children }: Props) {
  return (
    <header className="on-dark relative isolate overflow-hidden bg-forest-900 text-white">
      <HeroArt variant="band" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[62%] md:block"
        imgClassName="h-full w-full object-cover object-[70%_50%] opacity-80 [mask-image:linear-gradient(to_left,black_45%,transparent_100%)]" />
      <div className="container-page relative pb-14 pt-28 md:pb-20 md:pt-36">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-on-dark-muted">
            <li><Link href="/" className="inline-flex min-h-8 items-center hover:text-white">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.href} className="flex items-center gap-1">
                <ChevronRight aria-hidden className="h-3.5 w-3.5" />
                <Link href={c.href} className="inline-flex min-h-8 items-center hover:text-white">{c.label}</Link>
              </li>
            ))}
            <li className="flex items-center gap-1" aria-current="page">
              <ChevronRight aria-hidden className="h-3.5 w-3.5" />
              <span className="text-on-dark">{eyebrow}</span>
            </li>
          </ol>
        </nav>
        <h1 className="mt-8 max-w-4xl text-[clamp(2.3rem,1.5rem+3.3vw,4.6rem)] font-light leading-[1.04] tracking-[-0.035em] text-white">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-dark">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
