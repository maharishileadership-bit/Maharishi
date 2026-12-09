import Image from "next/image";
import type { solution } from "@/data/landing/stress-anxiety";
import { Reveal } from "./Reveal";
import { Accent, BookButton, Eyebrow, container, h2Light } from "./ui";

type SolutionProps = { content: typeof solution };
type Wave = SolutionProps["content"]["effortless"]["types"][number]["wave"];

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
const figureCard =
  "rounded-[2rem] border border-border/70 bg-card shadow-[0_30px_70px_-50px_rgba(7,29,64,0.5)]";
const rowLabel = "text-[10px] font-medium uppercase tracking-[0.22em]";

/** Stylised EEG trace per meditation type: fast and dense (gamma), slow and uneven (theta), smooth spindles (alpha-1). */
function wavePath(kind: Wave, row: number) {
  const points: string[] = [];
  for (let x = 0; x <= 200; x += kind === "gamma" ? 1 : 2) {
    const t = x + row * 37;
    let y = 0;
    if (kind === "gamma") {
      y = Math.sin(t * 1.9) * (1.6 + 3.2 * Math.abs(Math.sin(t * 0.045 + row)));
    } else if (kind === "theta") {
      y = Math.sin(t * 0.07) * 1.4 + Math.sin(t * 0.19 + row) * 0.9;
      const dip = Math.sin(t * 0.052 + row * 2);
      if (dip > 0.93) y += (dip - 0.93) * 70;
    } else {
      y =
        Math.sin(t * 0.42) *
        (1.4 + 3 * Math.pow(Math.sin(t * 0.024 + row * 0.6), 2));
    }
    points.push(`${x === 0 ? "M" : "L"}${x} ${(8 + row * 14 + y).toFixed(2)}`);
  }
  return points.join(" ");
}

function EegTrace({ kind, className }: { kind: Wave; className: string }) {
  return (
    <svg
      viewBox="0 0 200 44"
      className={`h-11 w-full max-w-[220px] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={kind === "gamma" ? 0.7 : 1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {[0, 1, 2].map((row) => (
        <path key={row} d={wavePath(kind, row)} />
      ))}
    </svg>
  );
}

export function Solution({ content }: SolutionProps) {
  const { quote, effortless, deepRest, learn } = content;
  const { rowLabels } = effortless;
  const axisMin = Math.min(...deepRest.chartTicks);
  const pct = (value: number) => `${(value / axisMin) * 100}%`;

  return (
    <section
      id="solution"
      className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,hsl(var(--sky)/0.22)_0%,hsl(var(--background))_100%)] py-18 md:py-30"
    >
      <div className={container}>
        {/* 01 — Effortless: heading with the featured quote as its companion */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16">
          <Reveal>
            <Eyebrow className="mb-6">{content.eyebrow}</Eyebrow>
            <h2 className={h2Light}>
              {content.titleLead} <Accent>{content.titleAccent}</Accent>
            </h2>
            <p className={`${tagline} mt-6`}>{effortless.tagline}</p>
            <p className={`${bodyText} mt-5`}>{effortless.body}</p>
          </Reveal>

          <Reveal delay={0.12}>
            <figure className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-56px_rgba(7,29,64,0.7)] sm:aspect-[16/10] lg:aspect-[5/4]">
                <Image
                  src={quote.image}
                  alt={`${quote.name}, ${quote.role}`}
                  fill
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  className="object-cover object-[60%_20%]"
                />
              </div>
              <div className="relative z-10 mx-4 -mt-16 rounded-[1.5rem] border border-border/70 bg-card p-6 shadow-[0_30px_60px_-40px_rgba(7,29,64,0.55)] sm:mx-8 sm:-mt-20 sm:p-8 lg:-ml-10 lg:mr-8">
                <span
                  aria-hidden
                  className="block font-serif text-6xl leading-[0.55] text-[hsl(var(--peach-deep))]"
                >
                  &ldquo;
                </span>
                <blockquote className="font-serif text-2xl font-light leading-[1.25] text-primary sm:text-[1.75rem]">
                  {quote.before}
                  <em className="italic text-[hsl(var(--peach-deep))]">
                    {quote.highlight}
                  </em>
                  {quote.after}
                </blockquote>
                <figcaption className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="h-px w-7 bg-[hsl(var(--peach-deep))]" />
                  <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-primary">
                    {quote.name}
                  </span>
                  <span className="text-[12px] text-primary/55">
                    {quote.role}
                  </span>
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </div>

        {/* Comparison of the three types of meditation */}
        <Reveal className="mt-14 md:mt-20">
          <figure className={`${figureCard} p-5 sm:p-8 lg:p-10`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[hsl(var(--peach-deep))]">
                {effortless.comparisonTitle}
              </p>
              <p className="text-xs italic text-primary/45">
                {effortless.comparisonSource}
              </p>
            </div>

            <ol className="mt-6 grid gap-4 md:grid-cols-3 md:items-stretch">
              {effortless.types.map((type, index) => {
                const label = `${rowLabel} ${
                  type.isTm ? "text-[hsl(var(--peach))]" : "text-primary/45"
                }`;
                const rule = type.isTm
                  ? "divide-white/15 border-white/15"
                  : "divide-border/70 border-border/70";

                return (
                  <li
                    key={type.name}
                    className={`flex flex-col rounded-[1.5rem] border p-6 sm:p-7 ${
                      type.isTm
                        ? "border-transparent text-primary-foreground shadow-[0_30px_60px_-34px_rgba(7,29,64,0.75)]"
                        : "border-border/70 bg-[hsl(var(--cream))] text-primary"
                    }`}
                    style={
                      type.isTm
                        ? {
                            background:
                              "linear-gradient(155deg, hsl(var(--plum-soft)) 0%, hsl(var(--primary)) 62%)",
                          }
                        : undefined
                    }
                  >
                    <div className="md:min-h-[6.5rem]">
                      <span
                        className={`font-serif text-xl font-light leading-none ${
                          type.isTm
                            ? "text-[hsl(var(--peach))]"
                            : "text-primary/35"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-2 font-serif text-2xl font-medium leading-tight">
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
                    </div>

                    <dl className={`mt-5 flex-1 divide-y border-t ${rule}`}>
                      <div className="py-4">
                        <dt className={label}>{rowLabels.effort}</dt>
                        <dd className="mt-1.5 font-serif text-xl">
                          {type.effort}
                        </dd>
                      </div>
                      <div className="py-4">
                        <dt className={label}>{rowLabels.eeg}</dt>
                        <dd className="mt-2">
                          <EegTrace
                            kind={type.wave}
                            className={
                              type.isTm
                                ? "text-[hsl(var(--peach))]"
                                : "text-primary/60"
                            }
                          />
                        </dd>
                      </div>
                      <div className="py-4">
                        <dt className={label}>{rowLabels.waves}</dt>
                        <dd className="mt-1.5 text-[15px] font-medium">
                          {type.waves}
                        </dd>
                      </div>
                      <div className="pt-4">
                        <dt className={label}>{rowLabels.meaning}</dt>
                        <dd
                          className={`mt-1.5 text-[15px] leading-snug ${
                            type.isTm ? "text-white/85" : "text-primary/70"
                          }`}
                        >
                          {type.meaning}
                        </dd>
                      </div>
                    </dl>
                  </li>
                );
              })}
            </ol>

            <figcaption className="mx-auto mt-8 max-w-3xl text-center text-sm leading-[1.8] text-primary/65 sm:text-[15px]">
              {effortless.comparisonCaption}
            </figcaption>
          </figure>
        </Reveal>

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
            <figure className={`${figureCard} p-6 sm:p-9`}>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[hsl(var(--peach-deep))]">
                {deepRest.chartTitle}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-primary/75">
                <span className="inline-flex items-center gap-2">
                  <span className="rest-bar h-3.5 w-3.5 rounded-[3px] border border-primary/30" />
                  {deepRest.chartLegend.rest}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-3.5 w-3.5 rounded-[3px] bg-primary" />
                  {deepRest.chartLegend.tm}
                </span>
              </div>

              {/* Bars hang down from the zero line: a longer bar is a larger drop. */}
              <div className="mt-7 grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2">
                <div />
                <div className="grid grid-cols-3 gap-3 pb-3 text-center font-serif text-base leading-tight text-primary sm:text-lg">
                  {deepRest.markers.map((marker) => (
                    <p
                      key={marker.label}
                      className="flex items-end justify-center"
                    >
                      {marker.label}
                    </p>
                  ))}
                </div>

                <div className="relative h-56 sm:h-64" aria-hidden>
                  {deepRest.chartTicks.map((tick) => (
                    <span
                      key={tick}
                      className="absolute right-0 -translate-y-1/2 text-[10px] tabular-nums text-primary/45"
                      style={{ top: pct(tick) }}
                    >
                      {tick === 0 ? "0" : tick.toFixed(1).replace("-", "−")}
                    </span>
                  ))}
                </div>
                <div className="relative h-56 sm:h-64">
                  {deepRest.chartTicks.map((tick) => (
                    <span
                      key={tick}
                      aria-hidden
                      className={`absolute inset-x-0 border-t ${
                        tick === 0
                          ? "border-primary/50"
                          : "border-dashed border-primary/10"
                      }`}
                      style={{ top: pct(tick) }}
                    />
                  ))}
                  <ul className="relative grid h-full grid-cols-3 gap-3">
                    {deepRest.markers.map((marker) => (
                      <li
                        key={marker.label}
                        className="flex items-start justify-center gap-1.5 sm:gap-2.5"
                        aria-label={`${marker.label}: ${deepRest.chartLegend.rest} ${marker.rest}, ${deepRest.chartLegend.tm} ${marker.tm} (${marker.p})`}
                      >
                        <span
                          className="rest-bar w-[34%] max-w-12 rounded-b-md border border-t-0 border-primary/25"
                          style={{ height: pct(marker.rest) }}
                        />
                        <span
                          className="w-[34%] max-w-12 rounded-b-md bg-primary"
                          style={{ height: pct(marker.tm) }}
                        />
                      </li>
                    ))}
                  </ul>
                </div>

                <div />
                <div className="grid grid-cols-3 gap-3 pt-3 text-center font-serif text-sm italic text-primary/60">
                  {deepRest.markers.map((marker) => (
                    <p key={marker.label}>{marker.p}</p>
                  ))}
                </div>
              </div>
              <p className="mt-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-primary/40">
                {deepRest.chartAxis}
              </p>

              <figcaption className="mt-6 border-t border-border/70 pt-5">
                <p className="text-[15px] font-light leading-[1.8] text-primary/75">
                  {deepRest.chartCaption}
                </p>
                <p className="mt-3 text-xs italic leading-relaxed text-primary/45">
                  Source: {deepRest.source} {deepRest.chartSource}.
                </p>
              </figcaption>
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
