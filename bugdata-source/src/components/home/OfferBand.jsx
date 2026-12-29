import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";

const OFFERS = [
  {
    to: "/shop",
    label: "Shop",
    title: "Buy what you need, item by item.",
    body: "Websites, stores, SEO, hosting, email, branding and A4 to A0 banners, quoted per scope.",
  },
  {
    to: "/services",
    label: "Services",
    title: "Three tiers of digital marketing.",
    body: "Start with visibility, grow into a funnel, then run marketing as a system.",
  },
  {
    to: "/automations",
    label: "Automations",
    title: "Choose the work to take off your desk.",
    body: "Enquiries, documents, operations, customers, money and reporting, already mapped out.",
  },
];

export default function OfferBand() {
  return (
    <section className="relative border-b border-[hsl(var(--paper))]/12">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <SectionHead
          label="Ways to work with us"
          title={
            <>
              Pick the shape
              <br />
              <span className="text-[hsl(var(--paper))]/40">of the help you need.</span>
            </>
          }
          body="Some clients buy one thing. Others hand us the whole marketing and admin stack. Both are fine."
        />

        <div className="mt-12 grid gap-px bg-[hsl(var(--paper))]/12 md:grid-cols-3">
          {OFFERS.map((offer, i) => (
            <Reveal key={offer.to} delay={i * 0.05} className="bg-[hsl(var(--ink))]">
              <Link to={offer.to} className="group flex h-full flex-col justify-between p-7">
                <div>
                  <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">{offer.label}</span>
                  <h3 className="mt-4 text-xl font-medium leading-snug tracking-tight text-[hsl(var(--paper))] transition-colors group-hover:text-[hsl(var(--mint))]">
                    {offer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--paper))]/50">{offer.body}</p>
                </div>
                <span className="bd-mono mt-8 inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/45 transition-colors group-hover:text-[hsl(var(--paper))]">
                  Open {offer.label.toLowerCase()}
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}