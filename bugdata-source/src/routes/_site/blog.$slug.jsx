import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import CtaBand from "@/components/site/CtaBand";
import PostBody from "@/components/blog/PostBody";
import PostCard from "@/components/blog/PostCard";
import { BLOG_POSTS, formatPostDate, getPost } from "@/lib/blog";

export const Route = createFileRoute("/_site/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Article"} | Bugdata` },
      { name: "description", content: loaderData?.excerpt ?? "Practical notes from Bugdata." },
      { property: "og:type", content: "article" },
      { property: "og:title", content: loaderData?.title ?? "Bugdata article" },
      { property: "og:description", content: loaderData?.excerpt ?? "" },
    ],
  }),
  component: PostPage,
});

function PostPage() {
  const post = Route.useLoaderData();
  const more = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-[hsl(var(--paper))]/12">
        <div className="bd-grid-lines pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-[1400px] px-5 pb-12 pt-10 sm:px-8 lg:px-10 lg:pb-16 lg:pt-14">
          <Link
            to="/blog"
            className="bd-mono inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/45 transition-colors hover:text-[hsl(var(--paper))]"
          >
            <ArrowLeft className="h-3 w-3" />
            All articles
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="bd-mono text-[9px] text-[hsl(var(--mint))]">{post.category}</span>
            <span className="h-px w-5 bg-[hsl(var(--paper))]/20" />
            <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">{formatPostDate(post.date)}</span>
            <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/25">{post.readingTime}</span>
          </div>

          <h1 className="bd-display mt-5 max-w-4xl text-[clamp(2rem,4.6vw,3.8rem)] text-[hsl(var(--paper))]">
            {post.title}
          </h1>
        </div>
      </section>

      <section className="relative border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <PostBody post={post} />
        </div>
      </section>

      <section className="relative border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="bd-display text-[clamp(1.6rem,3vw,2.4rem)] text-[hsl(var(--paper))]">Keep reading</h2>
            <Link
              to="/blog"
              className="bd-mono inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/55 transition-colors hover:text-[hsl(var(--mint))]"
            >
              All articles
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {more.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}