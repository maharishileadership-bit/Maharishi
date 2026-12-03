import Image from "next/image";
import { Reveal } from "./Reveal";
import { DarkBackdrop, container } from "./ui";

type Quote = {
  text: string;
  name: string;
  role: string;
  logo: string;
  logoAlt: string;
};

export function TestimonialStrip({ quotes }: { quotes: readonly Quote[] }) {
  return (
    <section
      aria-label="What leaders say about Transcendental Meditation"
      className="relative overflow-hidden bg-[hsl(var(--primary)/0.92)] py-14 text-primary-foreground md:py-20"
    >
      <DarkBackdrop />
      <div className={container}>
        <div className="grid grid-cols-1 gap-px bg-primary-foreground/[0.08] md:grid-cols-3">
          {quotes.map((quote, index) => (
            <Reveal
              key={quote.name}
              delay={index * 0.12}
              className="flex h-full flex-col bg-[hsl(var(--primary)/0.88)] p-6 transition-colors hover:bg-[hsl(var(--peach)/0.08)] md:p-10"
            >
              <span
                aria-hidden
                className="font-serif text-5xl leading-none text-[hsl(var(--peach))]"
              >
                &ldquo;
              </span>
              <blockquote className="-mt-2 flex-1 font-serif text-lg font-light italic leading-[1.5] sm:text-xl md:text-[1.4rem]">
                {quote.text}
              </blockquote>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-14 w-28 shrink-0 items-center justify-center rounded-2xl bg-white px-4">
                  <Image
                    src={quote.logo}
                    alt={quote.logoAlt}
                    width={128}
                    height={64}
                    quality={72}
                    sizes="112px"
                    className="h-auto max-h-8 w-auto max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-medium uppercase tracking-[0.15em] text-[hsl(var(--peach))]">
                    {quote.name}
                  </p>
                  <p className="mt-1 text-[12px] leading-snug text-primary-foreground/50">
                    {quote.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
