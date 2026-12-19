type Props = { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; id?: string; as?: "h2" | "h3"; className?: string };

/** Section opener: small lime-dot label, light large title, optional intro. Colours follow the surrounding `.on-dark`. */
export function SectionHeading({ eyebrow, title, intro, id, as = "h2", className = "" }: Props) {
  const H = as;
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="label">{eyebrow}</p>
      <H id={id} className="title mt-5">{title}</H>
      {intro && <div className="mt-5 text-lg leading-relaxed text-muted [.on-dark_&]:text-on-dark">{intro}</div>}
    </div>
  );
}
