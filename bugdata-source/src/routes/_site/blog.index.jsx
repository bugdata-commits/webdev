import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import SectionHead from "@/components/site/SectionHead";
import CtaBand from "@/components/site/CtaBand";
import PostCard from "@/components/blog/PostCard";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/lib/blog";

export const Route = createFileRoute("/_site/blog/")({
  head: () => ({
    meta: [
      { title: "Insights — Websites, SEO, automation & hosting | Bugdata" },
      {
        name: "description",
        content:
          "Practical articles on websites that earn enquiries, search visibility across borders, automation worth building and hosting that holds up.",
      },
      { property: "og:title", content: "Bugdata Insights" },
      {
        property: "og:description",
        content: "Notes on getting found, getting answered and getting paid, for businesses selling anywhere.",
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <>
      <PageHeader
        label="Insights"
        title={
          <>
            Notes from
            <br />
            <span className="text-[hsl(var(--paper))]/40">the work itself.</span>
          </>
        }
        body="No listicles and no recycled advice. These are the things we explain on calls, written down properly, for businesses selling in one city or across several countries."
      />

      <section className="relative border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <PostCard post={featured} featured />

          <div className="mt-12">
            <SectionHead label="All articles" title="Read by problem, not by date." />
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {rest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[hsl(var(--paper))]/12 pt-6">
            <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/30">Topics</span>
            {BLOG_CATEGORIES.map((category) => (
              <span key={category} className="bd-mono border border-[hsl(var(--paper))]/15 px-3 py-1.5 text-[9px] text-[hsl(var(--paper))]/50">
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}