import SectionHead from "@/components/site/SectionHead";
import { PROCESS } from "@/lib/site";

export default function ProcessRail() {
  return (
    <section className="relative overflow-hidden bg-[hsl(var(--paper))] text-[hsl(var(--ink))]">
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionHead
          theme="paper"
          label="How we work"
          title={
            <>
              Process first.
              <br />
              <span className="text-[hsl(var(--ink))]/40">Tools when they fit.</span>
            </>
          }
          body="We make the work visible before recommending a tool. The answer might be a clearer process, a digital system, or a combination of both."
        />

        <ol className="mt-14 grid gap-px border border-[hsl(var(--ink))]/12 bg-[hsl(var(--ink))]/12 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((step) => (
            <li
              key={step.index}
              className="group bg-[hsl(var(--paper))] p-7 transition-colors hover:bg-[hsl(var(--ink))]/[0.03]"
            >
              <span className="bd-mono text-[hsl(var(--mint))]">
                <span className="text-[hsl(var(--ink))]/25">Step</span> {step.index}
              </span>
              <h3 className="mt-6 text-lg font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--ink))]/55">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}