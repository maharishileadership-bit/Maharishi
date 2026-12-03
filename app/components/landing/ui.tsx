import type { ReactNode } from "react";
import Link from "next/link";

type Tone = "light" | "dark";

/** Small uppercase label with a leading rule — the site's section eyebrow. */
export function Eyebrow({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const color =
    tone === "dark" ? "text-[hsl(var(--peach))]" : "text-[hsl(var(--peach-deep))]";
  const rule =
    tone === "dark" ? "bg-[hsl(var(--peach))]" : "bg-[hsl(var(--peach-deep))]";

  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] ${color} ${className}`}
    >
      <span className={`h-px w-7 shrink-0 ${rule}`} />
      {children}
    </p>
  );
}

/** Italic accent used inside serif headings. */
export function Accent({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: Tone;
}) {
  return (
    <em
      className={`italic ${
        tone === "dark"
          ? "text-[hsl(var(--peach))]"
          : "text-[hsl(var(--peach-deep))]"
      }`}
    >
      {children}
    </em>
  );
}

/** Primary call to action. `tone` is the surface the button sits on. */
export function BookButton({
  label,
  href = "#contact",
  tone = "light",
  className = "",
}: {
  label: string;
  href?: string;
  tone?: Tone;
  className?: string;
}) {
  const surface =
    tone === "dark"
      ? "border-transparent bg-[hsl(var(--peach))] text-primary hover:bg-white shadow-[0_22px_48px_-24px_hsl(var(--peach)/0.75)]"
      : "border-primary bg-primary text-white hover:bg-white hover:text-primary shadow-[0_18px_38px_-24px_rgba(7,29,64,0.45)]";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-4 rounded-full border px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] hover:-translate-y-0.5 ${surface} ${className}`}
    >
      <span>{label}</span>
      <span
        aria-hidden
        className="h-[0.42rem] w-[0.42rem] rounded-full bg-current opacity-70 transition-transform duration-300 group-hover:scale-150"
      />
    </Link>
  );
}

/** Dotted texture + soft glows shared by every dark navy section. */
export function DarkBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle, hsl(var(--cream)) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(circle at top left, hsl(var(--sky) / 0.16), transparent 26%), radial-gradient(circle at right bottom, hsl(var(--peach) / 0.16), transparent 26%)",
        }}
      />
    </>
  );
}

export const darkSection =
  "relative overflow-hidden bg-[hsl(var(--primary)/0.92)] py-18 md:py-30 text-primary-foreground";

export const container = "container relative mx-auto px-6 md:px-12";

export const h2Light =
  "font-serif text-3xl sm:text-4xl md:text-6xl font-light leading-[1.05] text-primary";

export const h2Dark =
  "font-serif text-3xl sm:text-4xl md:text-6xl font-light leading-[1.05]";
