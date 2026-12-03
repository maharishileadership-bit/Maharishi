import { LiteVideoEmbed } from "@/app/components/sections/LiteVideoEmbed";
import type { videoTestimonials } from "@/data/landing/stress-anxiety";
import { Reveal } from "./Reveal";
import {
  Accent,
  BookButton,
  DarkBackdrop,
  Eyebrow,
  container,
  darkSection,
  h2Dark,
} from "./ui";

type VideoTestimonialsProps = { content: typeof videoTestimonials };

const frame =
  "overflow-hidden border border-primary-foreground/10 bg-primary-foreground/[0.04] shadow-[0_28px_70px_-48px_rgba(0,0,0,0.7)]";

export function VideoTestimonials({ content }: VideoTestimonialsProps) {
  const [firstVideo, ...otherVideos] = content.videos;

  return (
    <section id="testimonials" className={`${darkSection} scroll-mt-20`}>
      <DarkBackdrop />
      <div className={container}>
        <Reveal className="max-w-3xl">
          <Eyebrow tone="dark" className="mb-6">
            {content.eyebrow}
          </Eyebrow>
          <h2 className={h2Dark}>
            {content.titleLead} <Accent tone="dark">{content.titleAccent}</Accent>
          </h2>
          <p className="mt-6 text-base font-light leading-[1.85] text-primary-foreground/60 sm:text-lg">
            {content.subheading}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-2">
          <Reveal className={frame}>
            <iframe
              src={content.linkedIn.src}
              height={399}
              width={504}
              allowFullScreen
              loading="lazy"
              title={content.linkedIn.title}
              className="h-[399px] w-full border-0"
            />
          </Reveal>

          {firstVideo ? (
            <Reveal delay={0.12} className={`${frame} self-center`}>
              <LiteVideoEmbed
                src={firstVideo.src}
                posterSrc={firstVideo.poster}
                title={firstVideo.title}
                teaser={{ eyebrow: firstVideo.eyebrow, title: firstVideo.teaser }}
              />
            </Reveal>
          ) : null}
        </div>

        {otherVideos.map((video) => (
          <Reveal key={video.src} className={`${frame} mt-5 lg:mx-auto lg:w-1/2`}>
            <LiteVideoEmbed
              src={video.src}
              posterSrc={video.poster}
              title={video.title}
              teaser={{ eyebrow: video.eyebrow, title: video.teaser }}
            />
          </Reveal>
        ))}

        <Reveal className="mt-12 flex flex-col items-center gap-6 text-center">
          <p className="text-sm italic text-primary-foreground/50">
            {content.note}
          </p>
          <BookButton label={content.cta} tone="dark" />
        </Reveal>
      </div>
    </section>
  );
}
