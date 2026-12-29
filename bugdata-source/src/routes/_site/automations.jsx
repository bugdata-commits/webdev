import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SectionHead from "@/components/site/SectionHead";
import CtaBand from "@/components/site/CtaBand";
import AutomationGroups from "@/components/automations/AutomationGroups";
import { AUTOMATION_COUNT, AUTOMATION_GROUPS } from "@/lib/offerings";

export const Route = createFileRoute("/_site/automations")({
  head: () => ({
    meta: [
      { title: "Automations — What we can take off your desk | Bugdata" },
      {
        name: "description",
        content:
          "Enquiries, documents, operations, customers, money and reporting. Explore the automations Bugdata can build into your business.",
      },
    ],
  }),
  component: AutomationsPage,
});

function AutomationsPage() {
  return (
    <>
      <PageHeader
        label="Automations"
        title={
          <>
            {AUTOMATION_COUNT} jobs
            <br />
            <span className="text-[hsl(var(--paper))]/40">you can stop doing by hand.</span>
          </>
        }
        body="This is not a fixed menu. It is a map of what usually slows a business down, grouped so you can point at the part that sounds like your week."
      />

      <section className="relative border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <AutomationGroups groups={AUTOMATION_GROUPS} />
        </div>
      </section>

      <section className="relative border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <SectionHead
            label="How it starts"
            title="One flow, proven, then the next."
            body="Automation goes wrong when someone tries to rebuild the whole business at once. We start with the task that costs the most and works from there."
          />

          <div className="mt-10 grid gap-px bg-[hsl(var(--paper))]/12 md:grid-cols-3">
            {[
              { index: "01", title: "Map the week", body: "We list what repeats, who does it and what it costs when it is missed." },
              { index: "02", title: "Build one flow", body: "The highest-value task gets connected and tested with the real team." },
              { index: "03", title: "Then extend", body: "Once it holds, we add the next flow, and train the people who use it." },
            ].map((step) => (
              <div key={step.index} className="bg-[hsl(var(--ink))] p-7">
                <span className="bd-mono text-[hsl(var(--mint))]">{step.index}</span>
                <h3 className="mt-5 text-lg font-medium tracking-tight text-[hsl(var(--paper))]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--paper))]/50">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              to="/diagnosis"
              className="bd-mono bg-[hsl(var(--mint))] px-5 py-3.5 text-[10px] text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))]"
            >
              Show us where the week goes
            </Link>
            <Link
              to="/shop"
              className="bd-mono inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/60 transition-colors hover:text-[hsl(var(--mint))]"
            >
              See automation setup in the shop
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}