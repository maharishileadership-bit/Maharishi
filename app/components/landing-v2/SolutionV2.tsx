"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import type { solution } from "@/data/landing/stress-anxiety-v2";
import { Reveal } from "../landing/Reveal";
import { Accent, BookButton, DarkBackdrop, Eyebrow, container } from "../landing/ui";

type Content = typeof solution;
type Wave = Content["effortless"]["types"][number]["wave"];

/** Stylised EEG trace: fast and dense (gamma), slow and uneven (theta), smooth spindles (alpha-1). */
function wavePath(kind: Wave) {
  const points: string[] = [];
  for (let x = 0; x <= 200; x += kind === "gamma" ? 1 : 2) {
    let y = 0;
    if (kind === "gamma") {
      y = Math.sin(x * 1.9) * (2 + 4 * Math.abs(Math.sin(x * 0.045)));
    } else if (kind === "theta") {
      y = Math.sin(x * 0.09) * 4 + Math.sin(x * 0.23) * 2.5;
    } else {
      y = Math.sin(x * 0.16) * 6;
    }
    points.push(`${x === 0 ? "M" : "L"}${x} ${(20 + y).toFixed(2)}`);
  }
  return points.join(" ");
}

function EffortlessPanel({ content }: { content: Content }) {
  const { effortless } = content;
  return (
    <div className="flex flex-col gap-7">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-end lg:gap-12">
        <h3 className="font-serif text-3xl font-light leading-[1.1] md:text-4xl">
          {effortless.tagline}
        </h3>
        <p className="text-[15px] font-light leading-[1.8] text-primary-foreground/70">
          {effortless.body}
        </p>
      </div>

      <ol className="grid gap-4 md:grid-cols-3">
        {effortless.types.map((type) => (
          <li
            key={type.name}
            className={`flex flex-col gap-3 rounded-[1.5rem] p-6 ${
              type.isTm
                ? "bg-[hsl(var(--peach))] text-primary"
                : "border border-primary-foreground/10 bg-primary-foreground/[0.05]"
            }`}
          >
            <p
              className={`text-[10px] font-medium uppercase leading-relaxed tracking-[0.2em] ${
                type.isTm ? "text-primary" : "text-primary-foreground/55"
              }`}
            >
              {type.name}
              {type.note ? ` · ${type.note}` : ""}
            </p>
            <svg
              viewBox="0 0 200 40"
              preserveAspectRatio="none"
              className={`h-10 w-full ${type.isTm ? "text-primary" : "text-primary-foreground/45"}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={type.isTm ? 1.8 : 1.1}
              strokeLinejoin="round"
              role="img"
              aria-label={`${type.waves} EEG pattern`}
            >
              <path d={wavePath(type.wave)} vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="font-serif text-[1.7rem] font-medium leading-tight">
              {type.effort}
            </p>
            <p
              className={`text-[13px] leading-snug ${
                type.isTm ? "text-primary/80" : "text-primary-foreground/60"
              }`}
            >
              {type.waves} · {type.meaning}
            </p>
          </li>
        ))}
      </ol>

      <p className="max-w-4xl text-[13px] leading-[1.7] text-primary-foreground/55">
        {effortless.comparisonCaption}{" "}
        <span className="text-primary-foreground/40">{effortless.comparisonSource}</span>
      </p>
    </div>
  );
}

function DeepRestPanel({ content }: { content: Content }) {
  const { deepRest } = content;
  const axisMin = Math.min(...deepRest.chartTicks);
  const pct = (value: number) => `${(value / axisMin) * 100}%`;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14">
      <div>
        <h3 className="font-serif text-3xl font-light leading-[1.1] md:text-4xl">
          {deepRest.title}
        </h3>
        <p className="mt-3 font-serif text-xl italic text-[hsl(var(--peach))] md:text-2xl">
          {deepRest.tagline}
        </p>
        {deepRest.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-4 text-[15px] font-light leading-[1.8] text-primary-foreground/70"
          >
            {paragraph}
          </p>
        ))}
        <p className="mt-4 text-[11px] italic leading-relaxed text-primary-foreground/40">
          Source: {deepRest.source}
        </p>
      </div>

      <figure className="rounded-[1.6rem] border border-primary-foreground/10 bg-primary-foreground/[0.05] p-6 sm:p-8">
        <p className="font-serif text-xl">{deepRest.chartTitle}</p>
        <div className="mt-3 flex flex-wrap gap-5 text-[12px] text-primary-foreground/65">
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-[3px] bg-primary-foreground/30" />
            {deepRest.chartLegend.rest}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-[3px] bg-[hsl(var(--peach))]" />
            {deepRest.chartLegend.tm}
          </span>
        </div>

        {/* Bars hang down from the zero line: a longer bar is a larger drop. */}
        <div className="relative mt-6 h-48 border-t border-primary-foreground/50 xl:h-56">
          {deepRest.chartTicks.slice(1).map((tick) => (
            <span
              key={tick}
              aria-hidden
              className="absolute inset-x-0 border-t border-dashed border-primary-foreground/10"
              style={{ top: pct(tick) }}
            />
          ))}
          <ul className="relative grid h-full grid-cols-3 gap-4">
            {deepRest.markers.map((marker) => (
              <li
                key={marker.label}
                className="flex items-start justify-center gap-2"
                aria-label={`${marker.label}: ${deepRest.chartLegend.rest} ${marker.rest}, ${deepRest.chartLegend.tm} ${marker.tm} (${marker.p})`}
              >
                <span
                  className="w-[30%] max-w-10 rounded-b-md bg-primary-foreground/30"
                  style={{ height: pct(marker.rest) }}
                />
                <span
                  className="w-[30%] max-w-10 rounded-b-md bg-[hsl(var(--peach))]"
                  style={{ height: pct(marker.tm) }}
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-4 text-center text-[12px]">
          {deepRest.markers.map((marker) => (
            <div key={marker.label}>
              <p className="font-medium">{marker.label}</p>
              <p className="text-primary-foreground/50">
                {marker.tm.toFixed(2).replace("-", "−")} · {marker.p}
              </p>
            </div>
          ))}
        </div>
        <figcaption className="mt-4 text-[12px] leading-relaxed text-primary-foreground/55">
          {deepRest.chartCaption}{" "}
          <span className="text-primary-foreground/40">{deepRest.chartSource}.</span>
        </figcaption>
      </figure>
    </div>
  );
}

function LearnPanel({ content }: { content: Content }) {
  const { learn } = content;
  return (
    <div className="flex flex-col gap-9">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-end lg:gap-12">
        <div>
          <h3 className="font-serif text-3xl font-light leading-[1.1] md:text-4xl">
            {learn.title}
          </h3>
          <p className="mt-3 font-serif text-xl italic text-[hsl(var(--peach))] md:text-2xl">
            {learn.tagline}
          </p>
        </div>
        <p className="text-[15px] font-light leading-[1.8] text-primary-foreground/70">
          {learn.body}
        </p>
      </div>

      <div className="relative">
        <div
          aria-hidden
          className="absolute inset-x-0 top-7 hidden h-px bg-primary-foreground/20 md:block"
        />
        <ol className="relative grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {learn.steps.map((step, index) => {
            const filled = index === 0 || index === learn.steps.length - 1;
            return (
              <li key={step.label} className="flex flex-col gap-2.5">
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-full font-serif text-3xl font-semibold ${
                    filled
                      ? "bg-[hsl(var(--peach))] text-primary"
                      : "border-2 border-[hsl(var(--peach))] bg-primary text-primary-foreground"
                  }`}
                >
                  {step.value}
                </span>
                <p className="text-lg font-medium">{step.label}</p>
                <p className="text-sm text-primary-foreground/55">{step.detail}</p>
              </li>
            );
          })}
        </ol>
      </div>

      <div>
        <BookButton label={learn.cta} tone="dark" />
      </div>
    </div>
  );
}

const TABS = [
  { label: "Effortless", Panel: EffortlessPanel },
  { label: "Deep Rest With an Alert Mind", Panel: DeepRestPanel },
  { label: "How You Learn", Panel: LearnPanel },
] as const;

/**
 * Dark "Deep Rest" solution section. On large screens the three chapters are pinned:
 * the section holds still while scrolling moves through tab 1 → 2 → 3, then the page continues.
 * On smaller screens the chapters simply stack.
 */
export function SolutionV2({ content }: { content: Content }) {
  const { quote } = content;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(TABS.length - 1, Math.floor(value * TABS.length));
    setActive((current) => (current === next ? current : next));
  });

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const travel = track.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + ((index + 0.5) / TABS.length) * travel,
      behavior: "smooth",
    });
  };

  const ActivePanel = TABS[active].Panel;

  return (
    <section
      id="solution"
      className="relative scroll-mt-20 bg-primary text-primary-foreground [overflow-x:clip]"
    >
      <DarkBackdrop />

      <div className={`${container} pt-20 md:pt-28`}>
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Eyebrow tone="dark" className="mb-7 justify-center">
            {content.eyebrow}
          </Eyebrow>
          <div className="relative h-24 w-24 overflow-hidden rounded-full border-[3px] border-[hsl(var(--peach))] md:h-28 md:w-28">
            <Image
              src={quote.image}
              alt={`${quote.name}, ${quote.role}`}
              fill
              sizes="112px"
              className="object-cover object-[50%_18%]"
            />
          </div>
          <blockquote className="mt-7 font-serif text-3xl font-light leading-[1.15] sm:text-4xl md:text-5xl">
            {quote.before}
            <em className="italic text-[hsl(var(--peach))]">{quote.highlight}</em>
            {quote.after}
          </blockquote>
          <p className="mt-5 text-sm text-primary-foreground/60">
            <span className="font-semibold text-primary-foreground">{quote.name}</span>
            {" · "}
            {quote.role}
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-20 max-w-3xl text-center md:mt-24">
          <h2 className="font-serif text-3xl font-light leading-[1.08] sm:text-4xl md:text-[3.2rem]">
            {content.titleLead} <Accent tone="dark">{content.titleAccent}</Accent>
          </h2>
        </Reveal>
      </div>

      {/* Large screens: pinned, scroll-driven tabs */}
      <div
        ref={trackRef}
        className="relative hidden lg:block"
        style={{ height: `${TABS.length * 100}vh` }}
      >
        <div className="sticky top-0 flex h-screen flex-col justify-start pb-8 pt-28">
          <div className={container}>
            <div
              role="tablist"
              aria-label={content.titleAccent}
              className="grid grid-cols-3 gap-2 rounded-[1.25rem] bg-primary-foreground/[0.06] p-2"
            >
              {TABS.map((tab, index) => {
                const selected = index === active;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    role="tab"
                    id={`solution-tab-${index}`}
                    aria-selected={selected}
                    aria-controls="solution-panel"
                    onClick={() => goTo(index)}
                    className={`rounded-xl px-5 py-3 text-left transition-colors duration-300 ${
                      selected
                        ? "bg-[hsl(var(--peach))] text-primary"
                        : "text-primary-foreground/75 hover:bg-primary-foreground/[0.06] hover:text-primary-foreground"
                    }`}
                  >
                    <span className="block text-[11px] tracking-[0.18em] opacity-75">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] font-semibold">{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 h-[2px] overflow-hidden rounded-full bg-primary-foreground/10">
              <motion.div
                className="h-full origin-left bg-[hsl(var(--peach))]"
                style={{ scaleX: scrollYProgress }}
              />
            </div>

            <div
              id="solution-panel"
              role="tabpanel"
              aria-labelledby={`solution-tab-${active}`}
              className="relative mt-9"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ActivePanel content={content} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Small screens: chapters stacked */}
      <div className={`${container} flex flex-col gap-16 pb-20 pt-14 lg:hidden`}>
        {TABS.map(({ label, Panel }, index) => (
          <Reveal key={label}>
            <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.26em] text-[hsl(var(--peach))]">
              {String(index + 1).padStart(2, "0")} · {label}
            </p>
            <Panel content={content} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
