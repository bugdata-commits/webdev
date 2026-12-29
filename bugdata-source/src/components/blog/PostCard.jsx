import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate } from "@/lib/blog";

export default function PostCard({ post, featured = false }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className={
        featured
          ? "group flex h-full flex-col justify-between border border-[hsl(var(--paper))]/12 bg-white/[0.02] p-6 transition-colors hover:border-[hsl(var(--mint))]/40 sm:p-9"
          : "group flex h-full flex-col justify-between border border-[hsl(var(--paper))]/12 bg-white/[0.015] p-6 transition-colors hover:border-[hsl(var(--mint))]/40"
      }
    >
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="bd-mono text-[9px] text-[hsl(var(--mint))]">{post.category}</span>
          <span className="h-px w-5 bg-[hsl(var(--paper))]/20" />
          <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">{formatPostDate(post.date)}</span>
          <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/25">{post.readingTime}</span>
        </div>
        <h3
          className={
            featured
              ? "bd-display mt-5 text-[clamp(1.6rem,3.4vw,2.6rem)] text-[hsl(var(--paper))] transition-colors group-hover:text-[hsl(var(--mint))]"
              : "mt-4 text-lg font-medium leading-snug tracking-tight text-[hsl(var(--paper))] transition-colors group-hover:text-[hsl(var(--mint))]"
          }
        >
          {post.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--paper))]/55">{post.excerpt}</p>
      </div>
      <span className="bd-mono mt-6 inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/45 transition-colors group-hover:text-[hsl(var(--paper))]">
        Read the article
        <ArrowUpRight className="h-3 w-3" />
      </span>
    </Link>
  );
}