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

        {/* 3 + 2 bento: the last two cards widen so the grid closes cleanly. */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 md:mt-16">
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
                <article className="group relative h-full overflow-hidden rounded-[1.6rem] border border-border/70 bg-[linear-gradient(160deg,hsl(var(--cream))_0%,hsl(var(--cream-card))_60%)] p-7 shadow-[0_18px_40px_-34px_rgba(7,29,64,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-[hsl(var(--peach-deep)/0.45)] hover:shadow-[0_30px_60px_-40px_rgba(7,29,64,0.45)] md:p-9">
                  <span
                    aria-hidden
                    className="absolute right-6 top-4 font-serif text-6xl font-light leading-none text-primary/[0.07] transition-colors group-hover:text-[hsl(var(--peach-deep)/0.22)] md:text-7xl"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--sky)/0.6)] text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-medium leading-tight text-primary md:text-[1.7rem]">
                    {card.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-[1.75] text-primary/65">
                    {card.copy}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
