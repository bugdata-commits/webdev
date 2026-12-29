import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Printer } from "lucide-react";
import { BANNER_SIZES } from "@/lib/offerings";

export default function BannerBuilder() {
  const [size, setSize] = useState("A1");
  const active = BANNER_SIZES.find((item) => item.code === size) ?? BANNER_SIZES[3];

  return (
    <div className="relative overflow-hidden border border-[hsl(var(--paper))]/12 bg-white/[0.02]">
      <div className="bd-grid-lines pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <span className="bd-mono text-[hsl(var(--mint))]">Print</span>
            <span className="h-px w-8 bg-[hsl(var(--paper))]/20" />
            <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">A4 → A0</span>
          </div>
          <h2 className="bd-display mt-5 text-[clamp(1.8rem,4vw,2.8rem)] text-[hsl(var(--paper))]">
            Banners sized to
            <br />
            <span className="bd-brand-text">the space you have.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[hsl(var(--paper))]/55">
            Choose the size you need. We design, proof and print, so the banner matches your brand instead of the
            printer's template.
          </p>

          <div className="mt-7">
            <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">Choose a size</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {BANNER_SIZES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSize(item.code)}
                  aria-pressed={size === item.code}
                  className={
                    size === item.code
                      ? "bd-mono min-w-[62px] border border-[hsl(var(--mint))] bg-[hsl(var(--mint))] px-4 py-3 text-[11px] text-[hsl(var(--ink))]"
                      : "bd-mono min-w-[62px] border border-[hsl(var(--paper))]/20 px-4 py-3 text-[11px] text-[hsl(var(--paper))]/65 transition-colors hover:border-[hsl(var(--paper))]/50 hover:text-[hsl(var(--paper))]"
                  }
                >
                  {item.code}
                </button>
              ))}
            </div>
          </div>

          <Link
            to="/contact"
            search={{ interest: `Banner print (${active.code})` }}
            className="bd-mono mt-6 inline-flex items-center gap-3 bg-[hsl(var(--mint))] px-5 py-3.5 text-[10px] text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))]"
          >
            Request a quote for {active.code}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="border border-[hsl(var(--paper))]/12 p-6">
          <div className="flex items-center justify-between">
            <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">Selected</span>
            <Printer className="h-4 w-4 text-[hsl(var(--paper))]/35" />
          </div>
          <p className="mt-4 text-4xl font-medium tracking-tight text-[hsl(var(--paper))]">{active.code}</p>
          <p className="bd-mono mt-2 text-[10px] text-[hsl(var(--mint))]">{active.mm}</p>
          <ul className="mt-6 space-y-2 border-t border-[hsl(var(--paper))]/10 pt-5">
            {["Design and proof included", "Pull-up or rigid backing", "Matched to your brand", "Delivery in Harare & Bulawayo"].map(
              (item) => (
                <li key={item} className="flex gap-2 text-xs leading-relaxed text-[hsl(var(--paper))]/50">
                  <span className="mt-[7px] h-1 w-1 shrink-0 bg-[hsl(var(--mint))]" />
                  {item}
                </li>
              ),
            )}
          </ul>
          <p className="bd-mono mt-5 text-[9px] text-[hsl(var(--paper))]/30">Prices shared with the quote</p>
        </div>
      </div>
    </div>
  );
}