import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import BrandMark from "@/components/site/BrandMark";
import { NAV, PHONE_DISPLAY } from "@/lib/site";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[hsl(var(--paper))]/12 bg-[hsl(var(--ink))]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-10">
        <Link to="/" className="group flex items-center" aria-label="Bugdata Investments home">
          <BrandMark />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="bd-mono text-[hsl(var(--paper))]/55 transition-colors hover:text-[hsl(var(--paper))]"
              activeProps={{ className: "text-[hsl(var(--mint))]" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/diagnosis"
            className="group hidden items-center gap-2 bg-[hsl(var(--mint))] px-5 py-3 text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))] sm:flex"
          >
            <span className="bd-mono text-[10px] font-medium">Book a diagnosis</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center border border-[hsl(var(--paper))]/20 text-[hsl(var(--paper))] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[hsl(var(--paper))]/12 bg-[hsl(var(--ink))] px-5 pb-8 pt-4 lg:hidden">
          <nav className="flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-[hsl(var(--paper))]/10 py-4 text-2xl font-medium tracking-tight text-[hsl(var(--paper))]"
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 text-[hsl(var(--paper))]/35" />
              </Link>
            ))}
          </nav>
          <Link
            to="/diagnosis"
            onClick={() => setOpen(false)}
            className="mt-6 flex items-center justify-between bg-[hsl(var(--mint))] px-5 py-4 text-[hsl(var(--ink))]"
          >
            <span className="bd-mono text-[11px] font-medium">Book a diagnosis</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <p className="bd-mono mt-5 text-[10px] text-[hsl(var(--paper))]/40">{PHONE_DISPLAY}</p>
        </div>
      )}
    </header>
  );
}