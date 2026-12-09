import Image from "next/image";
import type { programme } from "@/data/landing/stress-anxiety-v2";
import { Reveal } from "../landing/Reveal";
import { Accent, BookButton, DarkBackdrop, Eyebrow, container } from "../landing/ui";

type Content = typeof programme;

/** Option B program: dark band with an "At a glance" card and a vertical stage timeline, then the leaders block on a light band. */
export function ProgrammeV2({ content }: { content: Content }) {
  const { stages, glance, leaders } = content;

  return (
    <section id="programme" className="scroll-mt-20">
      <div className="relative bg-primary py-18 text-primary-foreground [overflow:clip] md:py-28">
        <DarkBackdrop />
        <div className={container}>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow tone="dark" className="mb-6">
                {content.eyebrow}
              </Eyebrow>
              <h2 className="font-serif text-4xl font-light leading-[1.04] sm:text-5xl md:text-[3.6rem]">
                {content.titleLead} <Accent tone="dark">{content.titleAccent}</Accent>
              </h2>
              <p className="mt-5 text-base text-primary-foreground/75 sm:text-lg">
                {content.subheading}
              </p>

              <dl className="mt-10 rounded-[1.5rem] bg-primary-foreground/[0.07] p-6 sm:p-7">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[hsl(var(--peach))]">
                  {content.glanceLabel}
                </p>
                {glance.map((fact, index) => (
                  <div
                    key={fact.label}
                    className={`flex items-baseline justify-between gap-4 py-4 ${
                      index < glance.length - 1 ? "border-b border-primary-foreground/10" : ""
                    }`}
                  >
                    <dd className="font-serif text-4xl font-medium leading-none">
                      {fact.value}
                    </dd>
                    <dt className="text-right text-sm text-primary-foreground/60">
                      {fact.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>

            <ol className="relative ml-5 flex flex-col gap-12 border-l-2 border-primary-foreground/15 pl-10 sm:ml-6 sm:pl-12">
              {stages.map((stage, index) => {
                const filled = index !== 1;
                return (
                  <li key={stage.num} className="relative">
                    <Reveal delay={index * 0.1}>
                      <span
                        className={`absolute -left-[3.94rem] top-0 flex h-11 w-11 items-center justify-center rounded-full font-serif text-lg font-semibold sm:-left-[4.44rem] ${
                          filled
                            ? "bg-[hsl(var(--peach))] text-primary"
                            : "border-2 border-[hsl(var(--peach))] bg-primary text-primary-foreground"
                        }`}
                      >
                        {stage.num}
                      </span>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[hsl(var(--peach))]">
                        {stage.label}
                      </p>
                      <h3 className="mt-3 font-serif text-3xl font-light leading-tight md:text-4xl">
                        {stage.title}
                      </h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {stage.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-primary-foreground/25 px-3 py-1 text-xs text-primary-foreground/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="mt-4 max-w-2xl text-[15px] font-light leading-[1.8] text-primary-foreground/75">
                        {stage.body}
                      </p>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>

      {/* Designed for leaders */}
      <div className="bg-[hsl(var(--cream))] py-18 md:py-28">
        <div className={container}>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <Reveal>
              <h2 className="font-serif text-4xl font-light leading-[1.06] text-primary sm:text-5xl">
                {leaders.titleLead} <Accent>{leaders.titleAccent}</Accent>{" "}
                {leaders.titleTail}
              </h2>
              <p className="mt-6 text-base font-light leading-[1.85] text-primary/70 sm:text-lg">
                {leaders.body}
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {leaders.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="rounded-2xl border border-border bg-card px-5 py-4 text-[15px] leading-snug text-primary"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <BookButton label={leaders.cta} />
              </div>
            </Reveal>

            <Reveal delay={0.12} className="mx-auto w-full max-w-[28rem]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[1.75rem] shadow-[0_40px_90px_-50px_rgba(7,29,64,0.55)]">
                <Image
                  src={leaders.image.src}
                  alt={leaders.image.alt}
                  fill
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="object-cover object-[62%_50%]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
