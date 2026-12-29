import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { SERVICES } from "@/lib/site";

export const Route = createFileRoute("/_site/solutions/$slug")({
  head: ({ params }) => {
    const service = SERVICES.find((item) => item.slug === params?.slug);
    return {
      meta: [
        { title: service ? `${service.label} — Bugdata` : "Solutions — Bugdata" },
        { name: "description", content: service ? service.blurb : "Practical business systems built in Zimbabwe." },
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useParams();
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    return (
      <div className="mx-auto max-w-[1400px] px-5 py-28 sm:px-8 lg:px-10">
        <p className="bd-mono text-[hsl(var(--mint))]">404</p>
        <h1 className="bd-display mt-4 text-4xl text-[hsl(var(--paper))]">That service moved.</h1>
        <Link
          to="/solutions"
          className="bd-mono mt-8 inline-flex items-center gap-2 border border-[hsl(var(--paper))]/20 px-4 py-3 text-[10px] text-[hsl(var(--paper))]/70"
        >
          <ArrowLeft className="h-3 w-3" />
          All solutions
        </Link>
      </div>
    );
  }

  const { detail } = service;
  const others = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHeader label={detail.eyebrow} title={detail.heading} body={detail.intro}>
        <div className="mt-8 flex flex-wrap gap-2">
          {service.bullets.map((bullet) => (
            <span
              key={bullet}
              className="bd-mono border border-[hsl(var(--paper))]/15 px-3 py-2 text-[9px] text-[hsl(var(--paper))]/50"
            >
              {bullet}
            </span>
          ))}
        </div>
      </PageHeader>

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {detail.blocks.map((block, i) => (
              <Reveal key={block.label} delay={i * 0.08}>
                <article className="border-t border-[hsl(var(--paper))]/15 pt-7">
                  <div className="flex items-center justify-between">
                    <span className="bd-mono text-[hsl(var(--mint))]">{block.label}</span>
                    <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/25">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-5 text-[1.8rem] font-medium leading-tight tracking-tight text-[hsl(var(--paper))]">
                    {block.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--paper))]/55">{block.body}</p>
                  <ul className="mt-6 space-y-2.5">
                    {block.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm text-[hsl(var(--paper))]/65">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[hsl(var(--mint))]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 border-t border-[hsl(var(--paper))]/15 pt-10">
            <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">Foundations we can help with</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {detail.foundations.map((item) => (
                <span
                  key={item}
                  className="border border-[hsl(var(--paper))]/12 px-3 py-2 text-xs text-[hsl(var(--paper))]/55"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-5 border-t border-[hsl(var(--paper))]/15 pt-10 md:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                to="/solutions/$slug"
                params={{ slug: other.slug }}
                className="group flex items-center justify-between gap-6 border border-[hsl(var(--paper))]/12 p-6 transition-colors hover:border-[hsl(var(--mint))]/40"
              >
                <span>
                  <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">{other.label}</span>
                  <span className="mt-2 block text-lg font-medium tracking-tight text-[hsl(var(--paper))]">
                    {other.title}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[hsl(var(--paper))]/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[hsl(var(--mint))]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}