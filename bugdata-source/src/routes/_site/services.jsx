import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import TierCard from "@/components/services/TierCard";
import { SERVICE_TIERS } from "@/lib/offerings";

export const Route = createFileRoute("/_site/services")({
  head: () => ({
    meta: [
      { title: "Digital marketing services — three tiers | Bugdata" },
      {
        name: "description",
        content:
          "Three tiers of digital marketing: visibility, growth and scale. Search, content, paid campaigns, lead follow-up and reporting, built for Zimbabwean businesses.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Digital marketing services"
        title={
          <>
            Three tiers.
            <br />
            <span className="text-[hsl(var(--paper))]/40">One direction: up.</span>
          </>
        }
        body="Start where your business actually is. Move up when the tier below is working, not because a package says so. Delivered remotely to clients in any country or region."
      />

      <section className="relative border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-3">
            {SERVICE_TIERS.map((tier, i) => (
              <Reveal key={tier.index} delay={i * 0.06} className="h-full">
                <TierCard tier={tier} />
              </Reveal>
            ))}
          </div>

          <p className="bd-mono mt-8 text-[9px] text-[hsl(var(--paper))]/30">
            Retainers are quoted per business · Cancel with one month's notice
          </p>
        </div>
      </section>

      <section className="relative border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <SectionHead
            label="How we choose"
            title="The tier follows the problem, not the budget."
            body="If your site cannot be found, growth work is wasted. If your enquiries are not answered, more traffic makes it worse. We fix the lower step first."
          />

          <div className="mt-10 grid gap-px bg-[hsl(var(--paper))]/12 md:grid-cols-3">
            {[
              { q: "Nobody finds us", a: "Start at Visibility: search structure, Google Business Profile, service pages." },
              { q: "We get visitors, not enquiries", a: "Start at Growth: landing pages, content, campaigns and follow-up." },
              { q: "We are busy but chaotic", a: "Start at Scale: tracking, CRM, automation and a quarterly plan." },
            ].map((item) => (
              <div key={item.q} className="bg-[hsl(var(--ink))] p-7">
                <p className="bd-mono text-[9px] text-[hsl(var(--mint))]">{item.q}</p>
                <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--paper))]/60">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              to="/diagnosis"
              className="bd-mono bg-[hsl(var(--mint))] px-5 py-3.5 text-[10px] text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))]"
            >
              Not sure? Book a diagnosis
            </Link>
            <Link
              to="/solutions"
              className="bd-mono inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/60 transition-colors hover:text-[hsl(var(--mint))]"
            >
              Need the foundations built first? See our solutions
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}