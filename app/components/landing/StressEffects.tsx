import Image from "next/image";
import { Brain, HeartPulse, MoonStar, Smile, Zap } from "lucide-react";
import { Reveal } from "./Reveal";
import { Accent, Eyebrow, container, h2Light } from "./ui";

const icons = {
  clarity: Brain,
  sleep: MoonStar,
  emotion: Smile,
  heart: HeartPulse,
  energy: Zap,
} as const;

type EffectCard = {
  icon: keyof typeof icons;
  image: string;
  imageAlt: string;
  /** Tailwind object-position class keeping the subject in frame. */
  imagePosition: string;
  title: string;
  copy: string;
};

type StressEffectsProps = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  subheading: string;
  cards: readonly EffectCard[];
};

export function StressEffects({
  eyebrow,
  titleLead,
  titleAccent,
  subheading,
  cards,
}: StressEffectsProps) {
  return (
    <section id="effects" className="scroll-mt-20 bg-card py-18 md:py-30">
      <div className={container}>
        <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
            <h2 className={h2Light}>
              {titleLead} <Accent>{titleAccent}</Accent>
            </h2>
          </div>
          <p className="border-l-2 border-[hsl(var(--peach))] pl-5 text-base font-light leading-[1.85] text-primary/70 sm:text-lg">
            {subheading}
          </p>
        </Reveal>

        {/* 3 + 2 bento: three photo-topped cards, then two wide cards with the photo beside the copy. */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 md:mt-16">
          {cards.map((card, index) => {
            const Icon = icons[card.icon];
            const wide = index >= 3;

            return (
              <Reveal
                key={card.title}
                delay={index * 0.07}
                className={`${wide ? "lg:col-span-3" : "lg:col-span-2"} ${
                  index === cards.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-border/70 bg-[hsl(var(--cream))] shadow-[0_18px_40px_-34px_rgba(7,29,64,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-[hsl(var(--peach-deep)/0.45)] hover:shadow-[0_30px_60px_-40px_rgba(7,29,64,0.45)] ${
                    wide ? "lg:flex-row" : ""
                  }`}
                >
                  <div
                    className={`relative aspect-[16/10] shrink-0 overflow-hidden ${
                      wide ? "lg:aspect-auto lg:min-h-[260px] lg:w-[46%]" : ""
                    }`}
                  >
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
                      className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${card.imagePosition}`}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-primary/55 via-primary/5 to-transparent"
                    />
                    <span
                      aria-hidden
                      className="absolute bottom-3 right-5 font-serif text-5xl font-light leading-none text-white/85"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative flex flex-1 flex-col justify-center p-7 pt-9 md:p-8 md:pt-10 lg:px-9">
                    <div
                      className={`absolute -top-6 left-7 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[hsl(var(--cream))] bg-primary text-[hsl(var(--peach))] md:left-8 ${
                        wide ? "lg:static lg:mb-5 lg:border-0" : ""
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="font-serif text-2xl font-medium leading-tight text-primary md:text-[1.7rem]">
                      {card.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-[1.75] text-primary/65">
                      {card.copy}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
