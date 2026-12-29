import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { SERVICES } from "@/lib/site";

export default function ServiceSlabs() {
  return (
    <section className="relative overflow-hidden">
      <div className="bd-grid-lines pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionHead
          label="What we build"
          title={
            <>
              Practical systems.
              <br />
              <span className="text-[hsl(var(--paper))]/40">Less chasing.</span>
            </>
          }
          body="Start with the part of the business that needs attention. We choose tools around the problem, not the other way round."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.08}>
              <Link
                to="/solutions/$slug"
                params={{ slug: service.slug }}
                className="group flex h-full flex-col border border-[hsl(var(--paper))]/12 bg-white/[0.015] p-7 transition-colors hover:border-[hsl(var(--mint))]/45 hover:bg-white/[0.04] lg:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="bd-mono text-[hsl(var(--mint))]">{service.index}</span>
                  <ArrowUpRight className="h-4 w-4 text-[hsl(var(--paper))]/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[hsl(var(--mint))]" />
                </div>
                <span className="bd-mono mt-8 text-[9px] text-[hsl(var(--paper))]/40">{service.label}</span>
                <h3 className="mt-3 text-[1.45rem] font-medium leading-snug tracking-tight text-[hsl(var(--paper))]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--paper))]/50">{service.blurb}</p>
                <ul className="mt-6 space-y-2 border-t border-[hsl(var(--paper))]/10 pt-5">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-xs text-[hsl(var(--paper))]/55">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-[hsl(var(--mint))]/70" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <span className="bd-mono mt-8 flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/45 transition-colors group-hover:text-[hsl(var(--paper))]">
                  Explore this service
                  <span className="h-px w-6 bg-current transition-all group-hover:w-10" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}