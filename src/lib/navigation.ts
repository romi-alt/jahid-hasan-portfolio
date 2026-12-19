/** Primary navigation (audit AUD-017: Education is a primary item; the CV is a button beside it). */
export const primaryNav = [
  { href: "/research/", label: "Research" },
  { href: "/publications/", label: "Publications" },
  { href: "/experience/", label: "Experience" },
  { href: "/education/", label: "Education" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

export const secondaryNav = [
  { href: "/education/", label: "Education" },
  { href: "/recognition/", label: "Recognition" },
  { href: "/photography/", label: "Photography" },
  { href: "/cv/", label: "Academic CV" },
] as const;

/** Pages without their own primary item are shown under the closest section, so the header always marks a location. */
const sectionOf: Record<string, string> = { "/recognition/": "/experience/", "/photography/": "/about/" };

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  const p = Object.entries(sectionOf).find(([k]) => pathname.startsWith(k))?.[1] ?? pathname;
  return p.startsWith(href);
}
