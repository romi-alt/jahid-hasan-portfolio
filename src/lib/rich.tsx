import { Fragment } from "react";

/**
 * Minimal inline formatter for content strings: `*text*` becomes <em>text</em> (used for species names such as
 * *Anabas testudineus*). Everything else is rendered as plain text — no HTML is ever interpreted.
 */
export function rich(text: string) {
  const parts = text.split(/(\*[^*\n]+\*)/g);
  return parts.map((p, i) =>
    p.length > 2 && p.startsWith("*") && p.endsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : <Fragment key={i}>{p}</Fragment>,
  );
}

/** The same string without formatting marks — for metadata, JSON-LD, aria-labels and file names. */
export const plain = (text: string) => text.replace(/\*([^*\n]+)\*/g, "$1");
