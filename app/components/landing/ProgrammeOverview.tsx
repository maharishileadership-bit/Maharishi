import type { programme } from "@/data/landing/stress-anxiety";
import { Reveal } from "./Reveal";
import { Accent, BookButton, Eyebrow, container, h2Light } from "./ui";

type ProgrammeOverviewProps = { content: typeof programme };

export function ProgrammeOverview({ content }: ProgrammeOverviewProps) {
  const { stages, glance, leaders } = content;

  return (
    <section id="programme" className="scroll-mt-20 bg-card py-18 md:py-30">
      <div className={container}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="mb-6 justify-center">{content.eyebrow}</Eyebrow>
          <h2 className={h2Light}>
            {content.titleLead} <Accent>{content.titleAccent}</Accent>
          </h2>
          <p className="mt-5 text-sm font-medium uppercase tracking-[0.2em] text-primary/55">
            {content.subheading}
          </p>
        </Reveal>

        {/* Stages */}
        <div className="relative mt-14 md:mt-20">
          <div
            aria-hidden
            className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-border lg:block"
          />
          <ol className="grid gap-5 lg:grid-cols-3 lg:gap-8">
            {stages.map((stage, index) => (
              <li key={stage.num}>
                <Reveal delay={index * 0.12} className="h-full">
                  <div className="relative flex h-full flex-col lg:items-center lg:text-center">
                    <div className="relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary font-serif text-2xl font-light text-primary-foreground ring-8 ring-card">
                      {stage.num}
                    </div>
                    <div className="flex h-full w-full flex-col rounded-[1.6rem] border border-border/70 bg-[linear-gradient(160deg,hsl(var(--cream))_0%,hsl(var(--cream-card))_60%)] p-7 shadow-[0_18px_40px_-34px_rgba(7,29,64,0.4)] md:p-8">
                      <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[hsl(var(--peach-deep))]">
                        {stage.label}
                      </p>
                      <h3 className="mt-3 font-serif text-2xl font-medium leading-tight text-primary md:text-[1.75rem]">
                        {stage.title}
                      </h3>
                      <div className="mt-4 flex flex-wrap gap-2 lg:justify-center">
                        {stage.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[hsl(var(--sky)/0.6)] px-3 py-1 text-[11px] font-medium text-primary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="mt-5 text-[15px] leading-[1.75] text-primary/65">
                        {stage.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* At a glance */}
        <Reveal className="mt-12 md:mt-16">
          <div
            className="relative overflow-hidden rounded-[2rem] px-6 py-9 text-primary-foreground sm:px-10 md:py-11"
            style={{
              background:
                "linear-gradient(145deg, hsl(var(--plum-soft)) 0%, hsl(var(--primary)) 58%, hsl(var(--plum)) 100%)",
            }}
          >
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 88% 100%, hsl(var(--peach) / 0.3), transparent 32%)",
              }}
            />
            <div className="relative grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-14">
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[hsl(var(--peach))]">
                {content.glanceLabel}
              </p>
              <dl className="grid gap-6 sm:grid-cols-3 sm:divide-x sm:divide-white/15">
                {glance.map((fact) => (
                  <div key={fact.label} className="sm:px-8 sm:first:pl-0">
                    <dd className="font-serif text-5xl font-light leading-none md:text-6xl">
                      {fact.value}
                    </dd>
                    <dt className="mt-3 text-[11px] uppercase tracking-[0.22em] text-white/65">
                      {fact.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>

        {/* Designed for leaders */}
        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <Reveal>
            <h3 className="font-serif text-3xl font-light leading-[1.1] text-primary sm:text-4xl md:text-5xl">
              {leaders.titleLead} <Accent>{leaders.titleAccent}</Accent>{" "}
              {leaders.titleTail}
            </h3>
            <p className="mt-6 text-base font-light leading-[1.9] text-primary/70 sm:text-lg">
              {leaders.body}
            </p>
            <div className="mt-9 hidden lg:block">
              <BookButton label={leaders.cta} />
            </div>
          </Reveal>

          <ol className="grid gap-px overflow-hidden rounded-[1.6rem] border border-border/70 bg-border/70 sm:grid-cols-2">
            {leaders.outcomes.map((outcome, index) => (
              <li key={outcome} className="bg-card">
                <Reveal
                  delay={index * 0.05}
                  className="flex h-full items-start gap-4 p-6 md:p-7"
                >
                  <span className="font-serif text-3xl font-light leading-none text-[hsl(var(--peach-deep))]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-1 text-[15px] leading-[1.6] text-primary/75">
                    {outcome}
                  </span>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="flex justify-center lg:hidden">
            <BookButton label={leaders.cta} />
          </div>
        </div>
      </div>
    </section>
  );
}
