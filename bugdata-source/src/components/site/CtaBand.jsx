import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-[hsl(var(--mint))] text-[hsl(var(--ink))]">
      <div className="bd-grid-lines-ink pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 bg-[hsl(var(--ink))]" />
              <span className="bd-mono text-[hsl(var(--ink))]/60">Start with one bottleneck</span>
            </div>
            <h2 className="bd-display mt-6 text-[clamp(2.4rem,6vw,5rem)]">
              Fix one thing.
              <br />
              Then the next.
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-md text-base leading-relaxed text-[hsl(var(--ink))]/70">
              Tell us where work gets stuck. We will help you map a practical first improvement, agree the scope, and
              only then talk about price.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/diagnosis"
                className="group flex items-center justify-between gap-6 bg-[hsl(var(--ink))] px-6 py-4 text-[hsl(var(--paper))]"
              >
                <span className="bd-mono text-[11px]">Book a business diagnosis</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/work"
                className="group flex items-center justify-between gap-6 border border-[hsl(var(--ink))]/25 px-6 py-4"
              >
                <span className="bd-mono text-[11px]">See our work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}