import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

export default function TierCard({ tier }) {
  return (
    <article
      className={
        tier.featured
          ? "relative flex h-full flex-col justify-between border border-[hsl(var(--mint))] bg-[hsl(var(--mint))]/[0.06] p-7"
          : "relative flex h-full flex-col justify-between border border-[hsl(var(--paper))]/12 bg-white/[0.015] p-7"
      }
    >
      {tier.featured ? (
        <span className="bd-mono absolute -top-3 left-7 bg-[hsl(var(--mint))] px-3 py-1.5 text-[9px] text-[hsl(var(--ink))]">
          Most chosen
        </span>
      ) : null}

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="bd-mono text-[hsl(var(--paper))]/35">{tier.index}</span>
          <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">{tier.cadence}</span>
        </div>
        <h3 className="bd-display mt-6 text-3xl text-[hsl(var(--paper))]">{tier.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--paper))]/60">{tier.tagline}</p>
        <p className="mt-5 border-t border-[hsl(var(--paper))]/10 pt-4 text-xs leading-relaxed text-[hsl(var(--paper))]/45">
          <span className="bd-mono mr-2 text-[9px] text-[hsl(var(--mint))]">Best for</span>
          {tier.bestFor}
        </p>
        <ul className="mt-5 space-y-2.5">
          {tier.includes.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[hsl(var(--paper))]/60">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[hsl(var(--mint))]" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <Link
        to="/contact"
        search={{ interest: `Digital marketing — ${tier.name}` }}
        className={
          tier.featured
            ? "bd-mono mt-8 flex items-center justify-between gap-4 bg-[hsl(var(--mint))] px-5 py-4 text-[10px] text-[hsl(var(--ink))]"
            : "bd-mono mt-8 flex items-center justify-between gap-4 border border-[hsl(var(--paper))]/20 px-5 py-4 text-[10px] text-[hsl(var(--paper))]/70 transition-colors hover:border-[hsl(var(--paper))]/50 hover:text-[hsl(var(--paper))]"
        }
      >
        Discuss {tier.name}
        <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </article>
  );
}