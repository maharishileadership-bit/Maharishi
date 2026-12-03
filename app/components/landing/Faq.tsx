import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/landing/stress-anxiety";
import { Reveal } from "./Reveal";
import { Accent, Eyebrow, container, h2Light } from "./ui";

type FaqProps = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  items: readonly FaqItem[];
};

export function Faq({ eyebrow, titleLead, titleAccent, items }: FaqProps) {
  return (
    <section id="faq" className="scroll-mt-20 bg-card py-18 md:py-30">
      <div className={container}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
            <h2 className={h2Light}>
              {titleLead} <Accent>{titleAccent}</Accent>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border-t border-border">
              {items.map((item, index) => (
                <details
                  key={item.question}
                  name="landing-faq"
                  open={index === 0}
                  className="group border-b border-border"
                >
                  <summary className="flex cursor-pointer list-none items-start gap-4 py-6 outline-offset-4 [&::-webkit-details-marker]:hidden">
                    <span className="w-8 shrink-0 pt-1 font-serif text-xl font-light leading-none text-[hsl(var(--peach-deep))]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-serif text-xl font-medium leading-snug text-primary transition-colors group-hover:text-[hsl(var(--peach-deep))] sm:text-2xl">
                      {item.question}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/80 text-primary transition-all duration-300 group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-primary-foreground">
                      <Plus className="h-4 w-4" />
                    </span>
                  </summary>
                  <div className="pb-7 pl-12 pr-2 sm:pr-12">
                    <p className="text-base leading-[1.85] text-primary/70">
                      {item.answer}
                    </p>
                    {item.source ? (
                      <p className="mt-4 text-xs italic leading-relaxed text-primary/50">
                        Source: {item.source}
                      </p>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
