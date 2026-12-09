import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import type { hero } from "@/data/landing/stress-anxiety-v2";
import { Reveal } from "../landing/Reveal";
import { Accent, BookButton, Eyebrow, container } from "../landing/ui";

type HeroV2Props = { content: typeof hero };

/** Light "sunlit editorial" hero: copy on the left, tall photo with a floating stat card on the right. */
export function HeroV2({ content }: HeroV2Props) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,hsl(var(--sky)/0.28)_0%,hsl(var(--background))_80%)] pb-16 pt-32 md:pb-24 md:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 88% 10%, hsl(var(--peach) / 0.18), transparent 26rem)",
        }}
      />

      <div className={container}>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <Reveal y={18}>
            <Eyebrow className="mb-6">{content.eyebrow}</Eyebrow>
            <h1 className="font-serif text-[2.7rem] font-light leading-[1.02] text-primary sm:text-6xl xl:text-[4.6rem]">
              {content.titleLead} <Accent>{content.titleAccent}</Accent>
            </h1>
            <p className="mt-6 font-serif text-2xl font-light italic leading-snug text-[hsl(var(--plum-soft))] sm:text-[1.9rem]">
              {content.subheadline}
            </p>
            <p className="mt-6 max-w-xl text-base font-light leading-[1.85] text-primary/70 sm:text-lg">
              {content.bodyShort}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <BookButton label={content.cta} />
              <Link
                href={content.secondaryCta.href}
                className="border-b border-primary pb-1 text-[12px] font-semibold uppercase tracking-[0.2em] text-primary hover:border-[hsl(var(--peach-deep))] hover:text-[hsl(var(--peach-deep))]"
              >
                {content.secondaryCta.label}
              </Link>
            </div>

            <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-7">
              {content.trust.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-primary/75"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-[hsl(var(--peach-deep))]"
                    strokeWidth={2.6}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-[36rem]">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[2rem] rounded-br-[12rem] bg-[hsl(var(--sky)/0.5)] shadow-[0_40px_90px_-50px_rgba(7,29,64,0.55)]">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 36rem, 92vw"
                className="object-cover object-[40%_50%]"
              />
            </div>
            <div className="absolute -left-3 bottom-10 flex items-center gap-4 rounded-[1.25rem] bg-card px-5 py-4 shadow-[0_24px_50px_-24px_rgba(7,29,64,0.35)] sm:-left-8">
              <span className="font-serif text-5xl font-semibold leading-none text-primary">
                {content.highlight.value}
              </span>
              <span className="max-w-[9.5rem] text-[13px] leading-snug text-primary/70">
                {content.highlight.label}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
