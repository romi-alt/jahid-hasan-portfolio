import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JsonLd } from "@/components/shared/JsonLd";
import { profile } from "@/content/profile";
import { contact } from "@/content/contact";
import { validateContent } from "@/content";
import { ALLOW_INDEXING, PERSON_ID, SITE_URL } from "@/lib/site";

// Fail the build if any content entry is invalid or references something that does not exist.
validateContent();

// One variable font file (latin subset) for every weight: fewer bytes before first render (audit AUD-033).
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const defaultTitle = `${profile.name} | ${profile.identity} Researcher`;
const defaultDescription = `${profile.name} is an MSc researcher at Suranaree University of Technology working on poultry liver transcriptomics, gene expression and environmental stress in animals.`;

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: { default: defaultTitle, template: `%s | ${profile.name}` },
  description: defaultDescription,
  applicationName: `${profile.name} — Academic portfolio`,
  authors: [{ name: profile.name }],
  creator: profile.name,
  robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#0b2416", colorScheme: "light" };

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: profile.name,
  givenName: profile.givenName,
  familyName: profile.familyName,
  jobTitle: profile.designation,
  description: profile.tagline,
  email: `mailto:${contact.primaryEmail}`,
  nationality: { "@type": "Country", name: "Bangladesh" },
  url: SITE_URL ? `${SITE_URL}/` : undefined,
  affiliation: { "@type": "CollegeOrUniversity", name: profile.affiliation, address: { "@type": "PostalAddress", addressLocality: "Nakhon Ratchasima", addressCountry: "TH" } },
  alumniOf: [{ "@type": "CollegeOrUniversity", name: "Patuakhali Science and Technology University", address: { "@type": "PostalAddress", addressCountry: "BD" } }],
  knowsAbout: [...profile.researchInterests.primary, ...profile.researchInterests.secondary],
  // Academic profiles only (Flickr is a photography profile; audit AUD-028).
  sameAs: contact.profiles.filter((p) => p.academic).map((p) => p.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${manrope.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest-900 focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
        <SiteFooter />
        <JsonLd data={personLd} />
      </body>
    </html>
  );
}
