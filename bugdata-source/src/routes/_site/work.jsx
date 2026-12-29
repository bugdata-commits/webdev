import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import WorkGrid from "@/components/home/WorkGrid";
import CtaBand from "@/components/site/CtaBand";

export const Route = createFileRoute("/_site/work")({
  head: () => ({
    meta: [
      { title: "Our work — Bugdata" },
      {
        name: "description",
        content:
          "Client websites, live products and working concepts built by Bugdata for businesses in Zimbabwe.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
      <PageHeader
        label="Our work"
        title={
          <>
            Built for real
            <br />
            <span className="text-[hsl(var(--paper))]/40">business needs.</span>
          </>
        }
        body="Client websites and live products, explained plainly. Concepts are shown separately from work that is actually running."
      />

      <WorkGrid showHead={false} showAllLink={false} />

      <section className="border-t border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-10">
          <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-start">
            <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">How to read this page</p>
            <div className="space-y-4 text-sm leading-relaxed text-[hsl(var(--paper))]/55">
              <p>
                <span className="text-[hsl(var(--mint))]">Live</span> means the site or product is running and public.
                <span className="text-[hsl(var(--paper))]"> Concept</span> means it is an idea we are exploring, not a
                client launch.
              </p>
              <p>
                We do not publish performance claims or testimonials without verified evidence. If you want to hear how
                a build went, ask us and we will point you to the client.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}