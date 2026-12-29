import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { HERO_IMAGE, STATS } from "@/lib/site";

const PROOF = ["Fixed scope, agreed price", "One bottleneck at a time", "Built in Zimbabwe, delivered worldwide"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bd-grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-40 right-[-8%] h-[440px] w-[440px] rounded-full bg-[hsl(var(--mint))]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1400px] px-5 pt-12 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
          <div className="bd-fade-in">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="h-1.5 w-1.5 bg-[hsl(var(--mint))]" />
              <span className="bd-mono text-[hsl(var(--paper))]/50">Business efficiency</span>
              <span className="bd-mono text-[hsl(var(--paper))]/20">/</span>
              <span className="bd-mono text-[hsl(var(--paper))]/50">Clients worldwide</span>
            </div>

            <h1 className="bd-display mt-6 break-words text-[clamp(2.1rem,7.4vw,6.1rem)] text-[hsl(var(--paper))]">
              Save time.
              <br />
              Cut costs.
              <br />
              <span className="mt-1 inline-block bg-[hsl(var(--mint))] px-2 pb-1 text-[hsl(var(--ink))]">
                Eliminate waste.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-[hsl(var(--paper))]/60">
              Most businesses do not lose money in one big decision. They lose it in the small gaps: enquiries that go
              cold, admin that repeats itself, customers who never find you. We find those gaps and close them with
              systems that fit how you already work.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/diagnosis"
                className="group flex items-center justify-between gap-8 bg-[hsl(var(--mint))] px-6 py-4 text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))]"
              >
                <span className="bd-mono text-[11px] font-medium">Book a business diagnosis</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/work"
                className="group flex items-center justify-between gap-8 border border-[hsl(var(--paper))]/20 px-6 py-4 text-[hsl(var(--paper))] transition-colors hover:border-[hsl(var(--paper))]/50"
              >
                <span className="bd-mono text-[11px]">Explore our work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <ul className="mt-10 grid gap-3 border-t border-[hsl(var(--paper))]/12 pt-5 sm:grid-cols-3">
              {PROOF.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[hsl(var(--paper))]/50">
                  <span className="mt-1.5 h-1 w-1 shrink-0 bg-[hsl(var(--mint))]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden border border-[hsl(var(--paper))]/15">
              <Image
                src={HERO_IMAGE}
                alt="Macro view of glowing mint-green filaments against dark metal, representing connected business systems"
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/5] lg:aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--ink))]/85 via-[hsl(var(--ink))]/10 to-transparent" />
              <div className="absolute left-4 top-4 flex items-center gap-2 border border-[hsl(var(--paper))]/20 bg-[hsl(var(--ink))]/60 px-2.5 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse bg-[hsl(var(--mint))]" />
                <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/70">Systems online</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/45">Better systems. More room to grow.</p>
                <p className="bd-display mt-2 text-2xl text-[hsl(var(--paper))]">
                  Make the work
                  <br />
                  work better.
                </p>
              </div>
            </div>
            <span className="absolute -left-px -top-px h-3 w-3 border-l border-t border-[hsl(var(--mint))]" />
            <span className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[hsl(var(--mint))]" />
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 border-t border-[hsl(var(--paper))]/12 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex items-baseline gap-3 border-b border-[hsl(var(--paper))]/10 py-5 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:px-5 sm:first:pl-0"
            >
              <dt className="bd-display text-2xl text-[hsl(var(--mint))]">{stat.value}</dt>
              <dd className="bd-mono text-[9px] leading-relaxed text-[hsl(var(--paper))]/40">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}