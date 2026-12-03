import Image from "next/image";
import { ArrowDown, Check } from "lucide-react";
import type { solution } from "@/data/landing/stress-anxiety";
import { Reveal } from "./Reveal";
import { Accent, BookButton, Eyebrow, container, h2Light } from "./ui";

type SolutionProps = { content: typeof solution };

function ChapterMark({ index }: { index: string }) {
  return (
    <div className="mb-5 flex items-center gap-4">
      <span className="font-serif text-5xl font-light leading-none text-[hsl(var(--peach-deep))] md:text-6xl">
        {index}
      </span>
      <span className="h-px w-16 bg-primary/15" />
    </div>
  );
}

const bodyText = "text-base font-light leading-[1.9] text-primary/70 sm:text-lg";
const tagline =
  "font-serif text-xl italic leading-snug text-primary/80 sm:text-2xl";

export function Solution({ content }: SolutionProps) {
  const { quote, effortless, deepRest, learn } = content;

  return (
    <section
      id="solution"
      className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,hsl(var(--sky)/0.22)_0%,hsl(var(--background))_100%)] py-18 md:py-30"
    >
      <div className={container}>
        {/* Featured quote */}
        <Reveal>
          <figure
            className="relative grid overflow-hidden rounded-[2rem] text-primary-foreground shadow-[0_40px_90px_-56px_rgba(7,29,64,0.7)] md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]"
            style={{
              background:
                "linear-gradient(145deg, hsl(var(--plum-soft)) 0%, hsl(var(--primary)) 58%, hsl(var(--plum)) 100%)",
            }}
          >
            <div className="relative min-h-[240px] md:min-h-[340px]">
              <Image
                src={quote.image}
                alt={`${quote.name}, ${quote.role}`}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-[60%_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-primary/80" />
            </div>
            <div className="relative flex flex-col justify-center p-7 sm:p-10 md:p-14">
              <span
                aria-hidden
                className="font-serif text-7xl leading-[0.6] text-[hsl(var(--peach))]"
              >
                &ldquo;
              </span>
              <blockquote className="font-serif text-3xl font-light leading-[1.2] sm:text-4xl md:text-[2.75rem]">
                {quote.before}
                <em className="italic text-[hsl(var(--peach))]">
                  {quote.highlight}
                </em>
                {quote.after}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                <span className="h-px w-7 bg-[hsl(var(--peach))]" />
                <span className="text-[12px] font-medium uppercase tracking-[0.15em] text-[hsl(var(--peach))]">
                  {quote.name}
                </span>
                <span className="text-[12px] text-primary-foreground/55">
                  {quote.role}
                </span>
              </figcaption>
            </div>
          </figure>
        </Reveal>

        {/* 01 — Effortless */}
        <div className="mt-16 grid items-center gap-12 md:mt-24 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Eyebrow className="mb-6">{content.eyebrow}</Eyebrow>
            <h2 className={h2Light}>
              {content.titleLead} <Accent>{content.titleAccent}</Accent>
            </h2>
            <p className={`${tagline} mt-6`}>{effortless.tagline}</p>
            <p className={`${bodyText} mt-5`}>{effortless.body}</p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-[2rem] border border-border/70 bg-card p-5 shadow-[0_30px_70px_-50px_rgba(7,29,64,0.5)] sm:p-8">
              <ol className="space-y-3">
                {effortless.types.map((type, index) => (
                  <li
                    key={type.name}
                    className={`flex items-start gap-4 rounded-[1.35rem] border px-5 py-5 ${
                      type.isTm
                        ? "border-transparent text-primary-foreground shadow-[0_24px_50px_-30px_rgba(7,29,64,0.7)]"
                        : "border-border/70 bg-[hsl(var(--cream))] text-primary"
                    }`}
                    style={
                      type.isTm
                        ? {
                            background:
                              "linear-gradient(145deg, hsl(var(--plum-soft)) 0%, hsl(var(--primary)) 62%)",
                          }
                        : undefined
                    }
                  >
                    <span
                      className={`font-serif text-2xl font-light leading-none ${
                        type.isTm
                          ? "text-[hsl(var(--peach))]"
                          : "text-primary/35"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-xl font-medium leading-tight sm:text-2xl">
                        {type.name}
                      </p>
                      {type.note ? (
                        <p
                          className={`mt-1.5 text-sm ${
                            type.isTm
                              ? "font-medium text-[hsl(var(--peach))]"
                              : "text-primary/55"
                          }`}
                        >
                          {type.note}
                        </p>
                      ) : null}
                      {type.isTm ? (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {effortless.tmTags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white/90"
                            >
                              <Check
                                className="h-3 w-3 text-[hsl(var(--peach))]"
                                strokeWidth={3}
                              />
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm leading-[1.75] text-primary/60">
                {effortless.comparisonCaption}
              </p>
            </div>
          </Reveal>
        </div>

        {/* 02 — Deep rest */}
        <div className="mt-16 grid items-center gap-12 md:mt-28 lg:grid-cols-2 lg:gap-20">
          <Reveal className="lg:order-2">
            <ChapterMark index="02" />
            <h3 className="font-serif text-3xl font-light leading-[1.1] text-primary sm:text-4xl md:text-5xl">
              {deepRest.title}
            </h3>
            <p className={`${tagline} mt-4`}>{deepRest.tagline}</p>
            {deepRest.paragraphs.map((paragraph) => (
              <p key={paragraph} className={`${bodyText} mt-5`}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.12} className="lg:order-1">
            <figure
              className="relative overflow-hidden rounded-[2rem] p-6 text-primary-foreground shadow-[0_40px_90px_-56px_rgba(7,29,64,0.7)] sm:p-9"
              style={{
                background:
                  "linear-gradient(160deg, hsl(var(--primary)) 0%, hsl(var(--plum)) 100%)",
              }}
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-80"
                style={{
                  background:
                    "radial-gradient(circle at 90% 0%, hsl(var(--peach) / 0.22), transparent 40%)",
                }}
              />
              <div className="relative">
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[hsl(var(--peach))]">
                  {deepRest.chartTitle}
                </p>
                <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                  {deepRest.markers.map((marker) => (
                    <li
                      key={marker}
                      className="flex items-center justify-between gap-4 py-5"
                    >
                      <span className="font-serif text-2xl font-light sm:text-3xl">
                        {marker}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[hsl(var(--peach)/0.14)] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[hsl(var(--peach))]">
                        <ArrowDown className="h-3.5 w-3.5" strokeWidth={2.4} />
                        {deepRest.markerNote}
                      </span>
                    </li>
                  ))}
                </ul>
                <figcaption>
                  <p className="mt-6 text-[15px] font-light leading-[1.8] text-primary-foreground/75">
                    {deepRest.chartCaption}
                  </p>
                  <p className="mt-4 text-xs italic leading-relaxed text-primary-foreground/45">
                    Source: {deepRest.source}
                  </p>
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </div>

        {/* 03 — How you learn */}
        <Reveal className="mt-16 md:mt-28">
          <div className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-[0_30px_70px_-50px_rgba(7,29,64,0.5)] sm:p-10 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
              <div>
                <ChapterMark index="03" />
                <h3 className="font-serif text-3xl font-light leading-[1.1] text-primary sm:text-4xl md:text-5xl">
                  {learn.title}
                </h3>
                <p className={`${tagline} mt-4`}>{learn.tagline}</p>
              </div>
              <div className="flex flex-col justify-end">
                <p className={bodyText}>{learn.body}</p>
              </div>
            </div>

            <ol className="mt-10 grid gap-px overflow-hidden rounded-[1.5rem] bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
              {learn.steps.map((step, index) => (
                <li
                  key={step.label}
                  className="relative bg-[hsl(var(--cream))] px-6 py-7"
                >
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[hsl(var(--peach-deep))]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-3 font-serif text-5xl font-light leading-none text-primary">
                    {step.value}
                  </p>
                  <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
                    {step.label}
                  </p>
                  <p className="mt-1.5 text-sm text-primary/55">{step.detail}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex justify-center">
              <BookButton label={learn.cta} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
