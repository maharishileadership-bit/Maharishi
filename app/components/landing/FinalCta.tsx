import { ContactInquiryForm } from "@/app/components/pages/ContactInquiryForm";
import { Reveal } from "./Reveal";
import { Accent, DarkBackdrop, Eyebrow, container, h2Dark } from "./ui";

type FinalCtaProps = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  subheading: string;
  cta: string;
  disclaimer: string;
};

export function FinalCta({
  eyebrow,
  titleLead,
  titleAccent,
  subheading,
  cta,
  disclaimer,
}: FinalCtaProps) {
  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-hidden bg-[hsl(var(--primary)/0.92)] py-20 text-primary-foreground md:py-28"
    >
      <DarkBackdrop />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, hsl(var(--peach) / 0.25) 0%, transparent 70%)",
        }}
      />
      <div className={container}>
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-16">
          <Reveal>
            <Eyebrow tone="dark" className="mb-6">
              {eyebrow}
            </Eyebrow>
            <h2 className={h2Dark}>
              {titleLead} <Accent tone="dark">{titleAccent}</Accent>
            </h2>
            <p className="mt-6 max-w-xl text-base font-light leading-[1.85] text-primary-foreground/65 sm:text-lg">
              {subheading}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ContactInquiryForm initialType="general" submitLabel={cta} />
          </Reveal>
        </div>

        <p className="mx-auto mt-14 max-w-3xl border-t border-primary-foreground/10 pt-8 text-center text-sm italic leading-[1.8] text-primary-foreground/45">
          {disclaimer}
        </p>
      </div>
    </section>
  );
}
