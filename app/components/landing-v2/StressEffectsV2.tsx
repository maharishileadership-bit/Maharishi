"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { Brain, HeartPulse, MoonStar, Smile, Zap } from "lucide-react";
import type { effects } from "@/data/landing/stress-anxiety-v2";
import { Reveal } from "../landing/Reveal";
import { Accent, Eyebrow, container } from "../landing/ui";

const icons = { clarity: Brain, sleep: MoonStar, emotion: Smile, heart: HeartPulse, energy: Zap } as const;

/** Phones/tablets: how long each item stays active before the next one takes over. */
const DURATION_MS = 5500;
/** Desktop: scroll distance (in viewport heights) spent on each item while the section is pinned. */
const SCROLL_VH_PER_ITEM = 60;

type StressEffectsV2Props = { content: typeof effects };

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return desktop;
}

/**
 * tm.org-style list + photo.
 * Desktop: the section pins to the screen and scrolling drives it — item 01's ring fills, then
 * 02 takes over with its photo, and so on to 05, after which the page scrolls on.
 * Phones/tablets: no pinning; items auto-rotate on a timer (paused on hover/focus, off for reduced motion).
 */
export function StressEffectsV2({ content }: StressEffectsV2Props) {
  const { cards } = content;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(trackRef, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const desktop = useIsDesktop();

  // Desktop: scroll position → active item + ring fill.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!desktop) return;
    const scaled = Math.min(Math.max(value, 0), 0.9999) * cards.length;
    const index = Math.floor(scaled);
    progress.set(scaled - index);
    setActive((current) => (current === index ? current : index));
  });

  // Phones/tablets: timer-driven rotation.
  const running = !desktop && inView && !paused && !reduceMotion;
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
    const track = trackRef.current;
    if (desktop && track) {
      // Scroll to the point where this item has just started filling.
      const top = track.getBoundingClientRect().top + window.scrollY;
      const travel = track.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: top + ((index + 0.05) / cards.length) * travel,
        behavior: "smooth",
      });
      return;
    }
    progress.set(0);
    setActive(index);
  };

  const card = cards[active];
  const Icon = icons[card.icon];

  return (
    <section id="effects" className="scroll-mt-20 bg-card">
      <div
        ref={trackRef}
        className="relative py-18 md:py-28 lg:py-0"
        style={desktop ? { height: `${100 + cards.length * SCROLL_VH_PER_ITEM}vh` } : undefined}
      >
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:pt-16">
          <div className={`${container} w-full`}>
            <div
              className="grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:gap-y-6"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
            >
              {/* Heading (DOM order: heading, photo, list — so phones read heading first) */}
              <Reveal className="lg:col-start-1 lg:row-start-1 lg:self-end">
                <Eyebrow className="mb-5">{content.eyebrow}</Eyebrow>
                <h2 className="font-serif text-3xl font-light leading-[1.06] text-primary sm:text-4xl lg:text-[2.6rem] xl:text-[2.9rem]">
                  {content.titleLead} <Accent>{content.titleAccent}</Accent>
                </h2>
                <p className="mt-4 max-w-xl text-base font-light leading-[1.75] text-primary/70">
                  {content.subheading}
                </p>
              </Reveal>

              {/* Photo with the active item's detail */}
              <Reveal
                delay={0.1}
                className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
              >
                <div className="relative aspect-[4/3.6] overflow-hidden rounded-[2rem] bg-primary shadow-[0_40px_90px_-50px_rgba(7,29,64,0.6)] lg:aspect-auto lg:h-[min(560px,calc(100vh-9rem))]">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={card.image}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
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

                  <div
                    className="absolute inset-x-6 bottom-7 sm:inset-x-10 sm:bottom-10"
                    aria-live="polite"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
              <ol
                className="flex flex-col lg:col-start-1 lg:row-start-2 lg:self-start"
                aria-label={content.eyebrow}
              >
                {cards.map((item, index) => {
                  const isActive = index === active;
                  const isDone = desktop && index < active;
                  return (
                    <li key={item.title}>
                      <button
                        type="button"
                        onClick={() => select(index)}
                        aria-current={isActive ? "true" : undefined}
                        className="group flex w-full items-center gap-4 rounded-xl py-1.5 text-left"
                      >
                        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center">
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
                              strokeWidth={isDone ? 2 : 1.5}
                              className={
                                isDone
                                  ? "stroke-primary"
                                  : isActive
                                    ? "stroke-primary/15"
                                    : "stroke-primary/30"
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
                                style={{ pathLength: reduceMotion && !desktop ? 1 : progress }}
                              />
                            ) : null}
                          </svg>
                          <span className="font-serif text-base text-primary">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </span>
                        <span
                          className={`text-xl transition-colors duration-300 xl:text-[1.4rem] ${
                            isActive
                              ? "text-primary"
                              : "text-primary/50 group-hover:text-primary/80"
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
        </div>
      </div>
    </section>
  );
}
