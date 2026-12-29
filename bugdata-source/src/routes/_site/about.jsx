import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import ProcessRail from "@/components/home/ProcessRail";
import CtaBand from "@/components/site/CtaBand";
import { Image } from "@/components/ui/image";
import { PROCESS_IMAGE } from "@/lib/site";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About — Bugdata" },
      {
        name: "description",
        content:
          "Bugdata helps businesses in Zimbabwe and worldwide spend less time on busywork and more time on work that earns and matters.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader
        label="About Bugdata"
        title={
          <>
            Make everyday business work
            <br />
            <span className="text-[hsl(var(--paper))]/40">better.</span>
          </>
        }
        body="We help businesses in Zimbabwe and around the world spend less time on busywork and more time on work that earns and matters. Process first. Tools when they fit."
      />

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div className="order-2 lg:order-1">
              <p className="bd-mono text-[9px] text-[hsl(var(--mint))]">Our approach</p>
              <h2 className="bd-display mt-5 text-[clamp(1.9rem,3.6vw,2.9rem)] text-[hsl(var(--paper))]">
                We make the work visible before recommending a tool.
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[hsl(var(--paper))]/55">
                <p>
                  The answer might be a clearer process, a digital system, or a combination of both. Bugdata brings
                  business processes, digital foundations and thoughtful technology together around the work that
                  matters.
                </p>
                <p>
                  Most of what we fix is unglamorous: a quote that takes three days to send, an enquiry nobody owns, a
                  stock count that lives in someone's head. Fixing those is usually worth more than a redesign.
                </p>
                <p>
                  We do not publish company histories, awards or performance claims we cannot verify. What we can show
                  you is the work, and how we would approach yours.
                </p>
              </div>

              <dl className="mt-10 grid gap-px border border-[hsl(var(--paper))]/12 bg-[hsl(var(--paper))]/10 sm:grid-cols-2">
                {[
                  ["Based in", "Harare, Zimbabwe"],
                  ["Serving", "Clients in any country or region"],
                  ["Starting point", "One bottleneck"],
                  ["Pricing", "Agreed before work begins"],
                ].map(([label, value]) => (
                  <div key={label} className="bg-[hsl(var(--ink))] p-5">
                    <dt className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">{label}</dt>
                    <dd className="mt-2 text-sm text-[hsl(var(--paper))]/75">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative overflow-hidden border border-[hsl(var(--paper))]/15">
                <Image
                  src={PROCESS_IMAGE}
                  alt="Notebook, pen and printed process diagrams on a dark desk, lit by a single hard light"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[hsl(var(--ink))] to-transparent p-5 pt-16">
                  <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/45">The first deliverable is clarity</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProcessRail />
      <CtaBand />
    </>
  );
}