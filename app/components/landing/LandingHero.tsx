import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "./Reveal";
import { Accent, BookButton, Eyebrow, container } from "./ui";

type LandingHeroProps = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  subheadline: string;
  body: string;
  cta: string;
  trust: readonly string[];
  image: { src: string; alt: string };
};

export function LandingHero({
  eyebrow,
  titleLead,
  titleAccent,
  subheadline,
  body,
  cta,
  trust,
  image,
}: LandingHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,hsl(var(--sky)/0.34)_0%,hsl(var(--background))_78%)] pb-16 pt-32 md:pb-24 md:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 85% 12%, hsl(var(--peach) / 0.2), transparent 26rem), radial-gradient(circle at 8% 0%, hsl(var(--cream-card) / 0.9), transparent 24rem)",
        }}
      />

      <div className={container}>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16">
          <Reveal y={18}>
            <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
            <h1 className="font-serif text-[2.6rem] font-light leading-[1.02] text-primary sm:text-6xl xl:text-7xl">
              {titleLead} <Accent>{titleAccent}</Accent>
            </h1>
            <p className="mt-6 font-serif text-2xl font-light italic leading-snug text-primary/85 sm:text-3xl">
              {subheadline}
            </p>
            <p className="mt-6 max-w-xl text-base font-light leading-[1.9] text-primary/70 sm:text-lg">
              {body}
            </p>

            <div className="mt-9">
              <BookButton label={cta} />
            </div>

            <ul className="mt-10 flex flex-col gap-3 border-t border-primary/10 pt-6 sm:flex-row sm:flex-wrap sm:gap-x-7">
              {trust.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.16em] text-primary/70"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--peach)/0.3)] text-[hsl(var(--peach-deep))]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-[30rem]">
            <div
              aria-hidden
              className="absolute -inset-5 rounded-t-full rounded-b-[2.5rem] border border-primary/10 sm:-inset-7"
              style={{ animation: "landingRing 7s ease-in-out infinite" }}
            />
            <div
              aria-hidden
              className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-[hsl(var(--peach)/0.35)] blur-3xl"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-[hsl(var(--sky)/0.5)] shadow-[0_40px_90px_-50px_rgba(7,29,64,0.55)]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 30rem, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent" />
            </div>
            <style>{`
              @keyframes landingRing {
                0%,100% { transform: scale(1); opacity: 0.55; }
                50% { transform: scale(1.03); opacity: 1; }
              }
            `}</style>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
