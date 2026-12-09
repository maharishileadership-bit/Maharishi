"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HeartPulse, Pill, Stethoscope } from "lucide-react";
import type { heartHealth } from "@/data/landing/stress-anxiety-v2";
import { Reveal } from "../landing/Reveal";
import { Eyebrow, container } from "../landing/ui";

type Content = typeof heartHealth;

const SCALE_MAX = 10;
const ease = [0.22, 1, 0.36, 1] as const;

function StatVisual({
  label,
  value,
  unit,
  caption,
  children,
}: {
  label: string;
  value: string;
  unit?: string;
  caption: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col">
      <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[hsl(var(--peach))]">
        {label}
      </p>
      <div className="mt-6 flex items-end gap-4 border-b border-primary-foreground/10 pb-7">
        <span className="font-serif text-8xl font-light leading-[0.8] text-[hsl(var(--peach))] md:text-9xl">
          {value}
        </span>
        {unit ? (
          <span className="pb-1 font-serif text-2xl italic text-[hsl(var(--peach))]">
            {unit}
          </span>
        ) : null}
      </div>
      <p className="mt-5 max-w-sm text-base leading-snug text-primary-foreground/80">
        {caption}
      </p>
      {children}
    </div>
  );
}

function RangeVisual({ content }: { content: Content }) {
  const { resistant } = content;
  return (
    <figure className="flex h-full flex-col">
      <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[hsl(var(--peach))]">
        2026 ACC Decision Pathway
      </p>
      <figcaption className="mt-4 font-serif text-2xl font-light">
        {resistant.chartTitle}
      </figcaption>
      <div className="mt-8 space-y-5">
        {resistant.ranges.map((range) => (
          <div
            key={range.label}
            className="grid grid-cols-[6.5rem_minmax(0,1fr)_3rem] items-center gap-3"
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
            <div className="relative h-3 rounded-full bg-primary-foreground/[0.08]">
              <motion.div
                className={`absolute inset-y-0 rounded-full ${
                  range.isTm ? "bg-[hsl(var(--peach))]" : "bg-[hsl(var(--sky)/0.55)]"
                }`}
                style={{ left: `${(range.min / SCALE_MAX) * 100}%` }}
                initial={{ width: 0 }}
                animate={{ width: `${((range.max - range.min) / SCALE_MAX) * 100}%` }}
                transition={{ duration: 0.8, ease, delay: 0.15 }}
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
        <div
          aria-hidden
          className="grid grid-cols-[6.5rem_minmax(0,1fr)_3rem] gap-3 text-[10px] tabular-nums text-primary-foreground/40"
        >
          <span />
          <div className="flex justify-between">
            <span>0</span>
            <span>5</span>
            <span>10</span>
          </div>
          <span />
        </div>
      </div>
      <p className="mt-auto pt-8 text-sm leading-relaxed text-primary-foreground/60">
        TM is the only meditation technique included, listed alongside diet, exercise and salt reduction.
      </p>
    </figure>
  );
}

/**
 * Heart-health evidence as an accordion: headings on the left; opening one swaps the
 * visual panel on the right (stat, range chart, risk figure). One item is always open.
 * Below lg the visual sits inside the open item instead.
 */
export function HeartHealthV2({ content }: { content: Content }) {
  const { adults, resistant, why, meaning } = content;
  const [open, setOpen] = useState(0);

  const items = [
    {
      icon: Stethoscope,
      tag: "2025 AHA / ACC guideline",
      title: adults.title,
      body: (
        <>
          <p className="text-sm italic text-primary/55">{adults.subheading}</p>
          {adults.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </>
      ),
      visual: (
        <StatVisual
          label="2025 AHA / ACC guideline"
          value={adults.stat}
          unit={adults.statUnit}
          caption={adults.statLabel}
        >
          <p className="mt-auto border-l-2 border-[hsl(var(--peach))] pl-4 pt-8 font-serif text-xl italic leading-snug text-primary-foreground/85">
            “consistent moderate- to high-level evidence”
          </p>
        </StatVisual>
      ),
    },
    {
      icon: Pill,
      tag: "2026 ACC pathway",
      title: resistant.title,
      body: (
        <>
          <p className="text-sm italic text-primary/55">
            {resistant.subheading}
            <em>{resistant.journal}</em>.
          </p>
          {resistant.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </>
      ),
      visual: <RangeVisual content={content} />,
    },
    {
      icon: HeartPulse,
      tag: "Lancet, 2021",
      title: why.title,
      body: <p>{why.body}</p>,
      visual: (
        <StatVisual label="Why TM matters" value={why.stat} caption={why.statLabel}>
          <div className="mt-auto rounded-2xl bg-primary-foreground/[0.07] p-5">
            <p className="text-[15px] leading-relaxed text-primary-foreground/85">
              <span className="font-semibold text-[hsl(var(--peach))]">{meaning.label}</span>{" "}
              {meaning.body}
            </p>
          </div>
        </StatVisual>
      ),
    },
  ];

  return (
    <section id="heart-health" className="scroll-mt-20 bg-background py-18 md:py-28">
      <div className={container}>
        <Reveal className="max-w-4xl">
          <Eyebrow className="mb-6">{content.eyebrow}</Eyebrow>
          <h2 className="font-serif text-3xl font-light leading-[1.1] text-primary sm:text-4xl md:text-5xl">
            {content.title}
          </h2>
          <p className="mt-6 max-w-3xl text-base font-light leading-[1.85] text-primary/65 sm:text-lg">
            {content.subheading}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          {/* Accordion */}
          <Reveal>
            <ul className="border-t border-primary/15">
              {items.map((item, index) => {
                const isOpen = index === open;
                const Icon = item.icon;
                return (
                  <li key={item.title} className="border-b border-primary/15">
                    <h3>
                      <button
                        type="button"
                        id={`heart-acc-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`heart-acc-panel-${index}`}
                        onClick={() => setOpen(index)}
                        className="flex w-full items-center gap-4 py-6 text-left"
                      >
                        <Icon
                          className={`h-5 w-5 shrink-0 ${
                            isOpen ? "text-[hsl(var(--peach-deep))]" : "text-primary/45"
                          }`}
                          strokeWidth={1.7}
                        />
                        <span
                          className={`flex-1 font-serif text-2xl leading-tight transition-colors md:text-[1.7rem] ${
                            isOpen ? "text-primary" : "text-primary/60 hover:text-primary/85"
                          }`}
                        >
                          {item.title}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-primary/50 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`heart-acc-panel-${index}`}
                          role="region"
                          aria-labelledby={`heart-acc-${index}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-4 pb-7 pl-9 text-[15px] font-light leading-[1.8] text-primary/75">
                            {item.body}
                            <span className="inline-block rounded-full border border-primary/15 px-3 py-1 text-xs font-medium text-primary/70">
                              {item.tag}
                            </span>
                            <div className="mt-4 rounded-[1.5rem] bg-primary p-7 text-primary-foreground lg:hidden">
                              {item.visual}
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* Visual panel for the open item */}
          <Reveal delay={0.1} className="hidden lg:block">
            <div className="sticky top-28 min-h-[30rem] overflow-hidden rounded-[2rem] bg-primary p-10 text-primary-foreground shadow-[0_40px_90px_-50px_rgba(7,29,64,0.7)] xl:p-12">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={open}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease }}
                  className="flex min-h-[25rem] flex-col"
                >
                  {items[open].visual}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <p className="max-w-4xl text-sm italic leading-[1.8] text-primary/55">
            {content.disclaimer}
          </p>
          <details className="mt-6 border-t border-primary/10 pt-6">
            <summary className="cursor-pointer text-[11px] font-medium uppercase tracking-[0.26em] text-primary/60">
              Sources ({content.sources.length})
            </summary>
            <ol className="mt-4 max-w-5xl list-decimal space-y-3 pl-5 text-xs leading-[1.75] text-primary/55">
              {content.sources.map((source) => (
                <li key={source.href}>
                  {source.text}{" "}
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-[hsl(var(--peach-deep))] underline-offset-4 hover:underline"
                  >
                    {source.linkLabel}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        </Reveal>
      </div>
    </section>
  );
}
