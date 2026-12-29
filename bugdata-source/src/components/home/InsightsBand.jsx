import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import { BLOG_POSTS, formatPostDate } from "@/lib/blog";

const LATEST = BLOG_POSTS.slice(0, 3);

export default function InsightsBand() {
  return (
    <section className="relative border-b border-[hsl(var(--paper))]/12">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <SectionHead
          label="Insights"
          title={
            <>
              Practical notes
              <br />
              <span className="text-[hsl(var(--paper))]/40">on getting found and getting paid.</span>
            </>
          }
          body="What we learn from building sites and systems for businesses selling locally and across borders."
        />

        <div className="mt-12 grid gap-px bg-[hsl(var(--paper))]/12 md:grid-cols-3">
          {LATEST.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.05} className="bg-[hsl(var(--ink))]">
              <Link to="/blog/$slug" params={{ slug: post.slug }} className="group flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="bd-mono text-[9px] text-[hsl(var(--mint))]">{post.category}</span>
                    <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/30">{formatPostDate(post.date)}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-medium leading-snug tracking-tight text-[hsl(var(--paper))] transition-colors group-hover:text-[hsl(var(--mint))]">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--paper))]/50">{post.excerpt}</p>
                </div>
                <span className="bd-mono mt-6 inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/45 transition-colors group-hover:text-[hsl(var(--paper))]">
                  Read
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Link
          to="/blog"
          className="bd-mono mt-8 inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/60 transition-colors hover:text-[hsl(var(--mint))]"
        >
          All articles
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </section>
  );
}