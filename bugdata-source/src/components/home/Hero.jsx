import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { HERO_IMAGE, HERO_MOBILE_IMAGE, STATS } from "@/lib/site";

const PROOF = ["Fixed scope, agreed price", "One bottleneck at a time", "Built in Zimbabwe, delivered worldwide"];

export default function Hero() {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const layer = parallaxRef.current;
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = Math.max(-36, Math.min(36, window.scrollY * 0.12));
        layer.style.transform = `translate3d(0, ${offset}px, 0) scale(1.12)`;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden">
      {/* Responsive photo layer: atmospheric on phones, supporting the split layout on desktop. */}
      <div
        ref={parallaxRef}
        aria-hidden="true"
        className="bd-hero-parallax pointer-events-none absolute -inset-y-10 inset-x-0 -z-10 bg-cover bg-[center_28%] opacity-90 lg:hidden"
        style={{ backgroundImage: `url("${HERO_MOBILE_IMAGE}")` }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[hsl(var(--ink))]/25 via-[hsl(var(--ink))]/42 to-[hsl(var(--ink))]/65 lg:hidden" />
      <div className="bd-grid-lines pointer-events-none absolute inset-0 -z-10 opacity-40" />
      <div aria-hidden="true" className="bd-pond-ripple pointer-events-none absolute right-[8%] top-[34%] -z-10 h-48 w-48 opacity-70 sm:right-[16%] lg:right-[12%]" />
      <div className="pointer-events-none absolute -top-40 right-[-8%] -z-10 h-[440px] w-[440px] rounded-full bg-[hsl(var(--mint))]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1400px] px-5 pb-8 pt-10 sm:px-8 sm:pt-14 lg:px-10 lg:pb-0 lg:pt-20">
        <div className="grid items-center gap-9 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
          <div className="bd-fade-in min-w-0">
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 lg:justify-start">
              <span className="h-1.5 w-1.5 shrink-0 bg-[hsl(var(--mint))]" />
              <span className="bd-mono text-[hsl(var(--paper))]/65">Business efficiency</span>
              <span className="bd-mono text-[hsl(var(--paper))]/30">/</span>
              <span className="bd-mono text-[hsl(var(--paper))]/65">Clients worldwide</span>
            </div>

            <h1 className="bd-display mx-auto mt-6 max-w-[12ch] text-center text-[clamp(2.65rem,8.2vw,6.1rem)] text-[hsl(var(--paper))] lg:mx-0 lg:text-left">
              Save time.
              <br />
              Cut costs.
              <br />
              <span className="mt-1 inline-block max-w-full bg-[hsl(var(--mint))] px-2 pb-1 text-[hsl(var(--ink))]">
                Eliminate waste.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-center text-[clamp(0.98rem,1.3vw,1.2rem)] leading-[1.65] text-[hsl(var(--paper))]/75 lg:mx-0 lg:text-left">
              Most businesses do not lose money in one big decision. They lose it in the small gaps: enquiries that go
              cold, admin that repeats itself, customers who never find you. We find those gaps and close them with
              systems that fit how you already work.
            </p>

            <div className="mx-auto mt-7 flex max-w-xl flex-col gap-3 min-[520px]:flex-row min-[520px]:items-stretch lg:mx-0">
              <Link
                to="/diagnosis"
                className="group flex min-h-14 min-w-0 flex-1 items-center justify-between gap-4 bg-[hsl(var(--mint))] px-5 py-4 text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))] sm:px-6"
              >
                <span className="bd-mono text-[10px] font-medium sm:text-[11px]">Book a business diagnosis</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/work"
                className="group flex min-h-14 min-w-0 flex-1 items-center justify-between gap-4 border border-[hsl(var(--paper))]/35 bg-[hsl(var(--ink))]/35 px-5 py-4 text-[hsl(var(--paper))] backdrop-blur-sm transition-colors hover:border-[hsl(var(--paper))]/60 sm:px-6"
              >
                <span className="bd-mono text-[10px] sm:text-[11px]">Explore our work</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <ul className="mx-auto mt-8 grid max-w-xl gap-2.5 border-t border-[hsl(var(--paper))]/15 pt-4 sm:grid-cols-3 sm:gap-3 lg:mx-0 lg:mt-10 lg:pt-5">
              {PROOF.map((item) => (
                <li key={item} className="flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-[hsl(var(--paper))]/65 lg:justify-start lg:text-left">
                  <span className="mt-1.5 h-1 w-1 shrink-0 bg-[hsl(var(--mint))]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative overflow-hidden border border-[hsl(var(--paper))]/15">
              <Image
                src={HERO_IMAGE}
                alt="A glowing bee flying through a luminous honeycomb network"
                className="bd-bee-art aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--ink))]/85 via-[hsl(var(--ink))]/10 to-transparent" />
              <div className="absolute left-4 top-4 flex items-center gap-2 border border-[hsl(var(--paper))]/20 bg-[hsl(var(--ink))]/60 px-2.5 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse bg-[hsl(var(--mint))]" />
                <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/70">Systems online</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/55">Better systems. More room to grow.</p>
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

        <dl className="mt-9 grid grid-cols-2 border-t border-[hsl(var(--paper))]/15 sm:mt-12 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex items-baseline justify-center gap-2 border-b border-[hsl(var(--paper))]/10 py-4 text-center sm:gap-3 sm:border-b-0 sm:border-r sm:py-5 sm:last:border-r-0 sm:px-5 sm:first:pl-0 lg:justify-start lg:text-left"
            >
              <dt className="bd-display text-2xl text-[hsl(var(--mint))]">{stat.value}</dt>
              <dd className="bd-mono text-[8px] leading-relaxed text-[hsl(var(--paper))]/55 sm:text-[9px]">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
