"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Brain, HeartPulse, MoonStar, Smile, Zap } from "lucide-react";
import type { effects } from "@/data/landing/stress-anxiety-v2";
import { Reveal } from "../landing/Reveal";
import { Accent, Eyebrow, container } from "../landing/ui";

const icons = { clarity: Brain, sleep: MoonStar, emotion: Smile, heart: HeartPulse, energy: Zap } as const;

/** How long each item stays active before the next one takes over. */
const DURATION_MS = 5500;

type StressEffectsV2Props = { content: typeof effects };

/**
 * tm.org-style rotator: a numbered list on the left, one large photo on the right.
 * The active number fills a progress ring; when it completes, the next item (and its photo) takes over.
 * Auto-rotation runs only while the section is on screen, pauses on hover/focus, and is off for reduced motion.
 */
export function StressEffectsV2({ content }: StressEffectsV2Props) {
  const { cards } = content;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const running = inView && !paused && !reduceMotion;

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const next = progress.get() + (now - last) / DURATION_MS;
      last = now;
      if (next >= 1) {
        progress.set(0);
        setActive((current) => (current + 1) % cards.length);
      } else {
        progress.set(next);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, progress, cards.length]);

  const select = (index: number) => {
    progress.set(0);
    setActive(index);
  };

  const card = cards[active];
  const Icon = icons[card.icon];

  return (
    <section
      ref={sectionRef}
      id="effects"
      className="scroll-mt-20 bg-card py-18 md:py-28"
    >
      <div className={container}>
        <div
          className="grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:gap-y-9"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* Heading (DOM order: heading, photo, list — so phones read heading first) */}
            <Reveal className="lg:col-start-1 lg:row-start-1 lg:self-end">
              <Eyebrow className="mb-6">{content.eyebrow}</Eyebrow>
              <h2 className="font-serif text-3xl font-light leading-[1.06] text-primary sm:text-4xl md:text-[3.2rem]">
                {content.titleLead} <Accent>{content.titleAccent}</Accent>
              </h2>
              <p className="mt-5 max-w-xl text-base font-light leading-[1.8] text-primary/70">
                {content.subheading}
              </p>
            </Reveal>


          {/* Rotating photo with the active item's detail */}
          <Reveal delay={0.1} className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-[2rem] bg-primary shadow-[0_40px_90px_-50px_rgba(7,29,64,0.6)] lg:aspect-auto lg:h-[600px]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={card.image}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className={`object-cover ${card.imagePosition}`}
                  />
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/25 to-transparent"
              />

              <div className="absolute inset-x-6 bottom-7 sm:inset-x-10 sm:bottom-10" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex max-w-md items-start gap-4"
                  >
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-[hsl(var(--peach))] backdrop-blur-sm">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-medium leading-tight text-white sm:text-3xl">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.7] text-white/85 sm:text-base">
                        {card.copy}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          {/* Numbered list */}
            <ol className="flex flex-col gap-1 lg:col-start-1 lg:row-start-2 lg:self-start" aria-label={content.eyebrow}>
              {cards.map((item, index) => {
                const isActive = index === active;
                return (
                  <li key={item.title}>
                    <button
                      type="button"
                      onClick={() => select(index)}
                      aria-current={isActive ? "true" : undefined}
                      className="group flex w-full items-center gap-5 rounded-xl py-2.5 text-left"
                    >
                      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                        <svg
                          viewBox="0 0 48 48"
                          className="absolute inset-0 h-full w-full -rotate-90"
                          aria-hidden
                        >
                          <circle
                            cx="24"
                            cy="24"
                            r="22"
                            fill="none"
                            strokeWidth="1.5"
                            className={
                              isActive ? "stroke-primary/15" : "stroke-primary/35"
                            }
                          />
                          {isActive ? (
                            <motion.circle
                              cx="24"
                              cy="24"
                              r="22"
                              fill="none"
                              strokeWidth="2"
                              strokeLinecap="round"
                              className="stroke-primary"
                              style={{ pathLength: reduceMotion ? 1 : progress }}
                            />
                          ) : null}
                        </svg>
                        <span className="font-serif text-lg text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </span>
                      <span
                        className={`text-xl transition-colors duration-300 sm:text-2xl ${
                          isActive
                            ? "text-primary"
                            : "text-primary/55 group-hover:text-primary/80"
                        }`}
                      >
                        {item.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
        </div>
      </div>
    </section>
  );
}
