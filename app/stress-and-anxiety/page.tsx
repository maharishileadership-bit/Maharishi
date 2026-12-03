import type { Metadata } from "next";
import { Faq } from "@/app/components/landing/Faq";
import { FinalCta } from "@/app/components/landing/FinalCta";
import { HeartHealth } from "@/app/components/landing/HeartHealth";
import { LandingHero } from "@/app/components/landing/LandingHero";
import { ProgrammeOverview } from "@/app/components/landing/ProgrammeOverview";
import { RelatedBlogs } from "@/app/components/landing/RelatedBlogs";
import { Solution } from "@/app/components/landing/Solution";
import { StressEffects } from "@/app/components/landing/StressEffects";
import { TestimonialStrip } from "@/app/components/landing/TestimonialStrip";
import { VideoTestimonials } from "@/app/components/landing/VideoTestimonials";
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
  stressAnxietyPath,
  testimonialStrip,
  videoTestimonials,
} from "@/data/landing/stress-anxiety";

export const metadata: Metadata = {
  title: stressAnxietyMeta.title,
  description: stressAnxietyMeta.description,
  keywords: [
    "Transcendental Meditation for stress",
    "Transcendental Meditation for anxiety",
    "TM for stress and anxiety",
    "meditation for blood pressure",
    "stress reduction",
    siteName,
  ],
  alternates: { canonical: stressAnxietyPath },
  openGraph: {
    type: "website",
    url: stressAnxietyPath,
    title: `${stressAnxietyMeta.title} | ${siteName}`,
    description: stressAnxietyMeta.description,
    siteName,
    images: [{ url: hero.image.src, alt: hero.image.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${stressAnxietyMeta.title} | ${siteName}`,
    description: stressAnxietyMeta.description,
    images: [hero.image.src],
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

export default function StressAndAnxietyPage() {
  return (
    <div className="flex min-h-[100dvh] w-full flex-col bg-background selection:bg-[hsl(var(--peach))] selection:text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar ctaHref="#contact" />
      <main className="flex-1">
        <LandingHero {...hero} />
        <TestimonialStrip quotes={testimonialStrip} />
        <StressEffects {...effects} />
        <Solution content={solution} />
        <HeartHealth content={heartHealth} />
        <ProgrammeOverview content={programme} />
        <VideoTestimonials content={videoTestimonials} />
        <RelatedBlogs {...blogs} />
        <Faq {...faq} />
        <FinalCta {...finalCta} />
      </main>
      <Footer />
    </div>
  );
}
