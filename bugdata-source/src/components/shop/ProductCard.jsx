import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Globe, Mail, Palette, Printer, Search, Server, ShoppingBag, Workflow } from "lucide-react";

const ICONS = {
  globe: Globe,
  bag: ShoppingBag,
  search: Search,
  server: Server,
  mail: Mail,
  palette: Palette,
  printer: Printer,
  workflow: Workflow,
};

export default function ProductCard({ product, index }) {
  const Icon = ICONS[product.icon] ?? Globe;

  return (
    <article className="group flex h-full flex-col justify-between border border-[hsl(var(--paper))]/12 bg-white/[0.015] p-6 transition-colors hover:border-[hsl(var(--mint))]/40">
      <div>
        <div className="flex items-start justify-between gap-4">
          <span className="bd-mono text-[hsl(var(--mint))]">{String(index + 1).padStart(2, "0")}</span>
          <Icon className="h-5 w-5 text-[hsl(var(--paper))]/30 transition-colors group-hover:text-[hsl(var(--mint))]" />
        </div>
        <p className="bd-mono mt-6 text-[9px] text-[hsl(var(--paper))]/35">{product.tag}</p>
        <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight text-[hsl(var(--paper))]">
          {product.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--paper))]/55">{product.blurb}</p>
        <ul className="mt-5 space-y-2">
          {product.includes.map((item) => (
            <li key={item} className="flex gap-2 text-xs leading-relaxed text-[hsl(var(--paper))]/45">
              <span className="mt-[7px] h-1 w-1 shrink-0 bg-[hsl(var(--mint))]" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 flex items-center justify-between gap-4 border-t border-[hsl(var(--paper))]/10 pt-4">
        <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">{product.detail}</span>
        <Link
          to="/contact"
          search={{ interest: product.title }}
          className="bd-mono inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/70 transition-colors hover:text-[hsl(var(--mint))]"
        >
          Request a quote
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </article>
  );
}