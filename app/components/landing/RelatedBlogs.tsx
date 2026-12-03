import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getBlogPostBySlug, getBlogThumbnail } from "@/app/lib/blogs";
import { Reveal } from "./Reveal";
import { Accent, Eyebrow, container, h2Light } from "./ui";

type RelatedBlogsProps = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  posts: readonly { slug: string; title: string; teaser: string }[];
};

export function RelatedBlogs({
  eyebrow,
  titleLead,
  titleAccent,
  posts,
}: RelatedBlogsProps) {
  return (
    <section
      id="blogs"
      className="scroll-mt-20 bg-[linear-gradient(180deg,hsl(var(--sky)/0.22)_0%,hsl(var(--background))_100%)] py-18 md:py-30"
    >
      <div className={container}>
        <Reveal className="max-w-3xl">
          <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          <h2 className={h2Light}>
            {titleLead} <Accent>{titleAccent}</Accent>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3">
          {posts.map((post, index) => {
            const blogPost = getBlogPostBySlug(post.slug);
            const thumbnail = getBlogThumbnail({
              thumbnail: blogPost?.thumbnail ?? "",
            });

            return (
              <Reveal key={post.slug} delay={index * 0.1} className="h-full">
                <Link href={`/blog/${post.slug}`} className="group block h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-border/80 bg-card shadow-[0_28px_70px_-54px_rgba(7,29,64,0.55)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[hsl(var(--peach-deep)/0.45)]">
                    <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                      <Image
                        src={thumbnail}
                        alt={blogPost?.thumbnailAlt ?? post.title}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      {blogPost?.category ? (
                        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[hsl(var(--peach-deep))]">
                          {blogPost.category}
                        </p>
                      ) : null}
                      <h3 className="mt-3 font-serif text-2xl font-medium leading-[1.2] text-primary transition-colors group-hover:text-[hsl(var(--peach-deep))]">
                        {post.title}
                      </h3>
                      <p className="mt-3 flex-1 text-[15px] leading-[1.75] text-primary/65">
                        {post.teaser}
                      </p>
                      <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                        Read article
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </article>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
