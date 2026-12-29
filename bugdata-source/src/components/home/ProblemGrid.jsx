import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { PROBLEMS } from "@/lib/site";

export default function ProblemGrid() {
  return (
    <section className="relative overflow-hidden bg-[hsl(var(--paper))] text-[hsl(var(--ink))]">
      <div className="bd-grid-lines-ink pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionHead
          theme="paper"
          label="Where is it leaking?"
          title={
            <>
              Small gaps create
              <br />
              <span className="text-[hsl(var(--ink))]/40">expensive friction.</span>
            </>
          }
          body="It is rarely one dramatic problem. It is the small things that keep slipping through the day, repeated until they cost more than any single decision."
        />

        <div className="mt-14 grid gap-px border border-[hsl(var(--ink))]/12 bg-[hsl(var(--ink))]/12 md:grid-cols-3">
          {PROBLEMS.map((problem, i) => (
            <Reveal key={problem.index} delay={i * 0.08} className="bg-[hsl(var(--paper))]">
              <article className="group h-full p-7 transition-colors hover:bg-[hsl(var(--ink))] hover:text-[hsl(var(--paper))] lg:p-9">
                <div className="flex items-center justify-between">
                  <span className="bd-mono text-[hsl(var(--ink))]/35 transition-colors group-hover:text-[hsl(var(--paper))]/40">
                    {problem.index} / {problem.tag}
                  </span>
                  <span className="h-1.5 w-1.5 bg-[hsl(var(--mint))] opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <h3 className="mt-10 text-[1.6rem] font-medium leading-tight tracking-tight">{problem.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--ink))]/60 transition-colors group-hover:text-[hsl(var(--paper))]/55">
                  {problem.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}