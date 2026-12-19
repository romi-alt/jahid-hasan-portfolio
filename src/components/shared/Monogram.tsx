/** Original mark: a lime disc holding a stylised double helix (two strands and three base-pair rungs). */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden focusable="false">
      <circle cx="16" cy="16" r="16" fill="#cdee7e" />
      <path d="M11 6.5c0 6.3 10 6.7 10 13s-10 6.8-10 13" transform="translate(0 -3)" fill="none" stroke="#0b2416" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M21 6.5c0 6.3-10 6.7-10 13s10 6.8 10 13" transform="translate(0 -3)" fill="none" stroke="#0b2416" strokeWidth="1.9" strokeLinecap="round" opacity="0.55" />
      <path d="M12.6 8.2h6.8M12.6 23.8h6.8M14.8 16h2.4" stroke="#0b2416" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
