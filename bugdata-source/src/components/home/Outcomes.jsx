import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { OUTCOMES } from "@/lib/site";

export default function Outcomes() {
  return (
    <section className="relative overflow-hidden bg-[hsl(var(--paper))] text-[hsl(var(--ink))]">
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionHead
          theme="paper"
          label="What changes"
          title={
            <>
              More room for
              <br />
              <span className="text-[hsl(var(--ink))]/40">work that matters.</span>
            </>
          }
          body="The goal is not more software. It is fewer avoidable steps and a business that is easier to run when you are not standing over it."
        />

        <div className="mt-14 divide-y divide-[hsl(var(--ink))]/12 border-y border-[hsl(var(--ink))]/12">
          {OUTCOMES.map((outcome, i) => (
            <Reveal key={outcome.index} delay={i * 0.06}>
              <div className="group grid items-baseline gap-4 py-8 md:grid-cols-[80px_1fr_1.1fr] md:gap-10">
                <span className="bd-mono text-[hsl(var(--ink))]/30 transition-colors group-hover:text-[hsl(var(--ink))]">
                  {outcome.index}
                </span>
                <h3 className="text-[1.7rem] font-medium tracking-tight md:text-[2rem]">{outcome.title}</h3>
                <p className="max-w-md text-sm leading-relaxed text-[hsl(var(--ink))]/60">{outcome.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Link
            to="/about"
            className="group flex items-center gap-3 border border-[hsl(var(--ink))]/25 px-5 py-3 transition-colors hover:border-[hsl(var(--ink))]"
          >
            <span className="bd-mono text-[10px]">How we work</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <p className="bd-mono text-[9px] text-[hsl(var(--ink))]/40">Scope and price agreed before building starts</p>
        </div>
      </div>
    </section>
  );
}