import type { heartHealth } from "@/data/landing/stress-anxiety";
import { Reveal } from "./Reveal";
import { DarkBackdrop, Eyebrow, container, darkSection } from "./ui";

type HeartHealthProps = { content: typeof heartHealth };

const SCALE_MAX = 10;

const card =
  "h-full border border-primary-foreground/10 bg-primary-foreground/[0.04] p-6 sm:p-9 md:p-10";
const cardLabel =
  "text-[11px] font-medium uppercase tracking-[0.26em] text-[hsl(var(--peach))]";
const cardTitle = "mt-4 font-serif text-3xl font-light leading-[1.12] md:text-4xl";
const cardSub = "mt-3 text-sm leading-[1.7] text-primary-foreground/50";
const cardBody =
  "text-[15px] font-light leading-[1.85] text-primary-foreground/70";

export function HeartHealth({ content }: HeartHealthProps) {
  const { adults, resistant, why, meaning } = content;

  return (
    <section id="heart-health" className={`${darkSection} scroll-mt-20`}>
      <DarkBackdrop />
      <div className={container}>
        <Reveal className="max-w-5xl">
          <Eyebrow tone="dark" className="mb-6">
            {content.eyebrow}
          </Eyebrow>
          <h2 className="font-serif text-3xl font-light leading-[1.1] sm:text-4xl md:text-5xl">
            {content.title}
          </h2>
          <p className="mt-7 max-w-3xl text-base font-light leading-[1.85] text-primary-foreground/60 sm:text-lg">
            {content.subheading}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-2">
          {/* Card 1 */}
          <Reveal>
            <article className={card}>
              <p className={cardLabel}>01</p>
              <h3 className={cardTitle}>{adults.title}</h3>
              <p className={cardSub}>{adults.subheading}</p>

              <div className="my-8 flex items-end gap-4 border-y border-primary-foreground/10 py-7">
                <p className="font-serif text-7xl font-light leading-[0.85] text-[hsl(var(--peach))] md:text-8xl">
                  {adults.stat}
                </p>
                <div className="pb-1">
                  <p className="font-serif text-2xl font-light italic text-[hsl(var(--peach))]">
                    {adults.statUnit}
                  </p>
                  <p className="mt-1 max-w-[14rem] text-sm leading-snug text-primary-foreground/60">
                    {adults.statLabel}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {adults.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={cardBody}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Card 2 */}
          <Reveal delay={0.12}>
            <article className={card}>
              <p className={cardLabel}>02</p>
              <h3 className={cardTitle}>{resistant.title}</h3>
              <p className={cardSub}>
                {resistant.subheading}
                <em>{resistant.journal}</em>.
              </p>

              <figure className="my-8 border-y border-primary-foreground/10 py-7">
                <figcaption className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary-foreground/50">
                  {resistant.chartTitle}
                </figcaption>
                <div className="mt-5 space-y-4">
                  {resistant.ranges.map((range) => (
                    <div
                      key={range.label}
                      className="grid grid-cols-[5.75rem_minmax(0,1fr)_2.75rem] items-center gap-3 sm:grid-cols-[7rem_minmax(0,1fr)_3rem]"
                    >
                      <span
                        className={`text-sm ${
                          range.isTm
                            ? "font-semibold text-[hsl(var(--peach))]"
                            : "text-primary-foreground/70"
                        }`}
                      >
                        {range.label}
                      </span>
                      <div className="relative h-2.5 rounded-full bg-primary-foreground/[0.08]">
                        <div
                          className={`absolute inset-y-0 rounded-full ${
                            range.isTm
                              ? "bg-[hsl(var(--peach))]"
                              : "bg-[hsl(var(--sky)/0.55)]"
                          }`}
                          style={{
                            left: `${(range.min / SCALE_MAX) * 100}%`,
                            width: `${((range.max - range.min) / SCALE_MAX) * 100}%`,
                          }}
                        />
                      </div>
                      <span
                        className={`text-right text-sm tabular-nums ${
                          range.isTm
                            ? "font-semibold text-[hsl(var(--peach))]"
                            : "text-primary-foreground/70"
                        }`}
                      >
                        {range.min}–{range.max}
                      </span>
                    </div>
                  ))}
                </div>
                <div
                  aria-hidden
                  className="mt-3 grid grid-cols-[5.75rem_minmax(0,1fr)_2.75rem] gap-3 sm:grid-cols-[7rem_minmax(0,1fr)_3rem]"
                >
                  <span />
                  <div className="flex justify-between text-[10px] tabular-nums text-primary-foreground/35">
                    <span>0</span>
                    <span>5</span>
                    <span>10</span>
                  </div>
                  <span />
                </div>
              </figure>

              <div className="space-y-4">
                {resistant.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={cardBody}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Card 3 */}
          <Reveal className="lg:col-span-2">
            <article
              className={`${card} grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-14`}
            >
              <div className="md:border-r md:border-primary-foreground/10 md:pr-14">
                <p className="font-serif text-7xl font-light leading-[0.85] text-[hsl(var(--peach))] md:text-8xl">
                  {why.stat}
                </p>
                <p className="mt-3 max-w-[15rem] text-sm leading-snug text-primary-foreground/60">
                  {why.statLabel}
                </p>
              </div>
              <div>
                <p className={cardLabel}>03</p>
                <h3 className={cardTitle}>{why.title}</h3>
                <p className={`${cardBody} mt-4 max-w-3xl`}>{why.body}</p>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-5">
          <div className="border-l-2 border-[hsl(var(--peach))] bg-[hsl(var(--peach)/0.08)] px-6 py-7 sm:px-9">
            <p className="font-serif text-2xl font-light leading-[1.4] sm:text-3xl">
              <em className="italic text-[hsl(var(--peach))]">
                {meaning.label}
              </em>{" "}
              {meaning.body}
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <p className="max-w-4xl text-sm italic leading-[1.8] text-primary-foreground/50">
            {content.disclaimer}
          </p>

          <div className="mt-8 border-t border-primary-foreground/10 pt-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-primary-foreground/45">
              Sources
            </p>
            <ol className="mt-4 max-w-5xl list-decimal space-y-3 pl-5 text-xs leading-[1.75] text-primary-foreground/45 marker:text-[hsl(var(--peach))]">
              {content.sources.map((source) => (
                <li key={source.href}>
                  {source.text}{" "}
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-[hsl(var(--peach))] underline-offset-4 hover:underline"
                  >
                    {source.linkLabel}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
