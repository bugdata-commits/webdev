import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { SERVICES } from "@/lib/site";

export const Route = createFileRoute("/_site/solutions/")({
  head: () => ({
    meta: [
      { title: "Solutions — Bugdata" },
      {
        name: "description",
        content:
          "Digital foundations, operations systems and search and content for Zimbabwean businesses. Practical systems, less chasing.",
      },
    ],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <PageHeader
        label="What we build"
        title={
          <>
            Practical systems.
            <br />
            <span className="text-[hsl(var(--paper))]/40">Less chasing.</span>
          </>
        }
        body="Three ways we close the gaps that cost you time and customers. Most businesses start with one and add the next when it has proved itself."
      />

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="divide-y divide-[hsl(var(--paper))]/12 border-y border-[hsl(var(--paper))]/12">
            {SERVICES.map((service, i) => (
              <Reveal key={service.slug} delay={i * 0.05}>
                <Link
                  to="/solutions/$slug"
                  params={{ slug: service.slug }}
                  className="group grid gap-6 py-9 md:grid-cols-[70px_1fr_1fr] md:gap-10"
                >
                  <span className="bd-mono text-[hsl(var(--mint))]">{service.index}</span>
                  <div>
                    <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">{service.label}</span>
                    <h2 className="mt-3 text-[1.7rem] font-medium leading-snug tracking-tight text-[hsl(var(--paper))] transition-colors group-hover:text-[hsl(var(--mint))] md:text-[2.1rem]">
                      {service.title}
                    </h2>
                  </div>
                  <div>
                    <p className="max-w-md text-sm leading-relaxed text-[hsl(var(--paper))]/55">{service.blurb}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <span className="bd-mono mt-5 inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/45 transition-colors group-hover:text-[hsl(var(--paper))]">
                      Explore this service
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/diagnosis"
              className="bd-mono bg-[hsl(var(--mint))] px-5 py-3.5 text-[10px] text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))]"
            >
              Not sure which one? Start with a diagnosis
            </Link>
            <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/30">One bottleneck at a time</p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}