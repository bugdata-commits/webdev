import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import BrandMark from "@/components/site/BrandMark";
import { NAV, PHONE_DISPLAY, SERVICES, WHATSAPP_URL } from "@/lib/site";

export default function SiteFooter() {
  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="bg-[hsl(var(--ink))]">
      <div className="bd-brand-gradient h-[2px] w-full" />
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-2 gap-x-7 gap-y-10 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 border-b border-[hsl(var(--paper))]/10 pb-9 text-center lg:col-span-1 lg:border-0 lg:pb-0 lg:text-left">
            <div className="flex justify-center lg:justify-start"><BrandMark variant="footer" /></div>
            <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-[hsl(var(--paper))]/65 lg:mx-0 lg:mt-6 lg:max-w-xs">
              Business efficiency, built in Zimbabwe and delivered worldwide. We close the small gaps that quietly
              cost you time, money and customers.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="bd-mono mt-6 inline-flex min-h-12 items-center justify-center gap-2 border border-[hsl(var(--mint))]/35 px-4 text-[10px] text-[hsl(var(--mint))] transition-colors hover:border-[hsl(var(--mint))] hover:bg-[hsl(var(--mint))]/5 lg:justify-start lg:border-0 lg:px-0"
            >
              WhatsApp {PHONE_DISPLAY}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="min-w-0">
            <p className="bd-mono text-[10px] text-[hsl(var(--mint))]/75">Solutions</p>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to="/solutions/$slug"
                    params={{ slug: service.slug }}
                    className="text-sm text-[hsl(var(--paper))]/65 transition-colors hover:text-[hsl(var(--paper))]"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 min-w-0 border-t border-[hsl(var(--paper))]/10 pt-7 lg:col-span-1 lg:border-0 lg:pt-0">
            <p className="bd-mono text-[10px] text-[hsl(var(--mint))]/75">Company</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1 lg:gap-x-0">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[hsl(var(--paper))]/65 transition-colors hover:text-[hsl(var(--paper))]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <p className="bd-mono text-[10px] text-[hsl(var(--mint))]/75">Start here</p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/diagnosis"
                  className="text-sm text-[hsl(var(--paper))]/65 transition-colors hover:text-[hsl(var(--paper))]"
                >
                  Business diagnosis
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-[hsl(var(--paper))]/65 transition-colors hover:text-[hsl(var(--paper))]"
                >
                  Start a project
                </Link>
              </li>
              <li>
                <Link
                  to="/work"
                  className="text-sm text-[hsl(var(--paper))]/65 transition-colors hover:text-[hsl(var(--paper))]"
                >
                  Our work
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 border-t border-[hsl(var(--paper))]/10 pt-6 text-center sm:mt-14 sm:flex-row sm:justify-between sm:text-left">
          <p className="bd-mono text-[9px] leading-relaxed text-[hsl(var(--paper))]/45 sm:text-[10px]">© {year} Bugdata Investments</p>
          <p className="bd-mono text-[10px] text-[hsl(var(--paper))]/35">Harare, Zimbabwe · Clients worldwide</p>
        </div>
      </div>
    </footer>
  );
}