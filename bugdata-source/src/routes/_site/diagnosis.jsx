import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import DiagnosisFlow from "@/components/forms/DiagnosisFlow";

export const Route = createFileRoute("/_site/diagnosis")({
  head: () => ({
    meta: [
      { title: "Business diagnosis — Bugdata" },
      {
        name: "description",
        content:
          "Four short questions about where the work stalls. Bugdata replies with one practical first step, usually within a working day.",
      },
    ],
  }),
  component: DiagnosisPage,
});

function DiagnosisPage() {
  return (
    <>
      <PageHeader
        label="Business diagnosis"
        title={
          <>
            Four questions.
            <br />
            <span className="text-[hsl(var(--paper))]/40">One clear next step.</span>
          </>
        }
        body="No cost and no commitment. Tell us where the week slows down and we will tell you what we would fix first, even if it is not a project with us."
      />

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            <DiagnosisFlow />

            <aside className="space-y-5">
              <div className="border border-[hsl(var(--paper))]/12 p-6">
                <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">Why we ask first</p>
                <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--paper))]/60">
                  The right fix depends on the actual problem. A business losing enquiries needs a capture and follow-up
                  flow, not a new homepage. A business drowning in admin needs a different answer again.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--paper))]/60">
                  These questions are how we avoid selling you the wrong thing.
                </p>
              </div>

              <div className="border border-[hsl(var(--mint))]/30 bg-[hsl(var(--mint))]/5 p-6">
                <p className="bd-mono text-[9px] text-[hsl(var(--mint))]">What you get</p>
                <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[hsl(var(--paper))]/65">
                  <li className="flex gap-2.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-[hsl(var(--mint))]" />
                    A short written read of where the friction likely sits
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-[hsl(var(--mint))]" />
                    One practical first step you can take yourself
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-[hsl(var(--mint))]" />
                    An honest note if you do not need us yet
                  </li>
                </ul>
              </div>

              <div className="border border-[hsl(var(--paper))]/12 p-6">
                <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">Time</p>
                <p className="mt-3 text-2xl font-medium tracking-tight text-[hsl(var(--paper))]">About 2 minutes</p>
                <p className="mt-2 text-xs leading-relaxed text-[hsl(var(--paper))]/45">
                  You can go back and change anything before sending.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}