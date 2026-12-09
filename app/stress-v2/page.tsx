import type { Metadata } from "next";
import { Faq } from "@/app/components/landing/Faq";
import { FinalCta } from "@/app/components/landing/FinalCta";
import { RelatedBlogs } from "@/app/components/landing/RelatedBlogs";
import { TestimonialStrip } from "@/app/components/landing/TestimonialStrip";
import { VideoTestimonials } from "@/app/components/landing/VideoTestimonials";
import { HeartHealthV2 } from "@/app/components/landing-v2/HeartHealthV2";
import { HeroV2 } from "@/app/components/landing-v2/HeroV2";
import { ProgrammeV2 } from "@/app/components/landing-v2/ProgrammeV2";
import { SolutionV2 } from "@/app/components/landing-v2/SolutionV2";
import { StressEffectsV2 } from "@/app/components/landing-v2/StressEffectsV2";
import { Footer } from "@/app/components/sections/Footer";
import { Navbar } from "@/app/components/sections/Navbar";
import { siteName, siteUrl } from "@/app/lib/site";
import {
  blogs,
  effects,
  faq,
  finalCta,
  heartHealth,
  hero,
  programme,
  solution,
  stressAnxietyMeta,
  stressAnxietyOriginalPath,
  stressAnxietyPath,
  testimonialStrip,
  videoTestimonials,
} from "@/data/landing/stress-anxiety-v2";

/**
 * V2 of /stress-and-anxiety. The original page stays frozen; all new changes go here.
 * Section order vs. the original:
 *   - "Real Voices" video testimonials moved up to 2nd (right after the hero)
 *   - Quote testimonial strip moved down to where "One Program" was
 *   - "One Program, Lifetime of Benefits" moved down to where "Real Voices" was
 * V2-only section designs live in app/components/landing-v2 (hero, stress effects rotator,
 * scroll-pinned solution tabs, heart-health accordion, programme timeline) so the original stays frozen.
 * Kept out of search (noindex, canonical → original) so it doesn't compete with the live page.
 */
export const metadata: Metadata = {
  title: stressAnxietyMeta.title,
  description: stressAnxietyMeta.description,
  alternates: { canonical: stressAnxietyOriginalPath },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    url: stressAnxietyPath,
    title: `${stressAnxietyMeta.title} | ${siteName}`,
    description: stressAnxietyMeta.description,
    siteName,
    images: [{ url: hero.image.src, alt: hero.image.alt }],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: new URL(stressAnxietyPath, siteUrl).toString(),
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function StressAndAnxietyV2Page() {
  return (
    <div className="flex min-h-[100dvh] w-full flex-col bg-background selection:bg-[hsl(var(--peach))] selection:text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar ctaHref="#contact" />
      <main className="flex-1">
        <HeroV2 content={hero} />
        <VideoTestimonials content={videoTestimonials} />
        <StressEffectsV2 content={effects} />
        <SolutionV2 content={solution} />
        <HeartHealthV2 content={heartHealth} />
        <TestimonialStrip quotes={testimonialStrip} />
        <ProgrammeV2 content={programme} />
        <RelatedBlogs {...blogs} />
        <Faq {...faq} />
        <FinalCta {...finalCta} />
      </main>
      <Footer />
    </div>
  );
}
