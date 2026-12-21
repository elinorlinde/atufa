import Link from "next/link";

export const MiniSeal = () => (
  <svg className="mini-seal" viewBox="0 0 120 120" aria-hidden="true" style={{ ["--seal" as string]: "var(--paper)", ["--seal-ink" as string]: "var(--rose-deep)" }}>
    <use href="#seal-blank" />
  </svg>
);

export function CtaButton({ href = "/#moods", children, className = "" }: { href?: string; children: React.ReactNode; className?: string }) {
  return (
    <Link className={`btn ${className}`} href={href} data-cta>
      <MiniSeal />
      {children}
    </Link>
  );
}
