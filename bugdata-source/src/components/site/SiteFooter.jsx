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
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <BrandMark variant="footer" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-[hsl(var(--paper))]/55">
              Business efficiency, built in Zimbabwe and delivered worldwide. We close the small gaps that quietly
              cost you time, money and customers.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="bd-mono mt-6 inline-flex items-center gap-2 text-[10px] text-[hsl(var(--mint))] hover:underline"
            >
              WhatsApp {PHONE_DISPLAY}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div>
            <p className="bd-mono text-[10px] text-[hsl(var(--paper))]/35">Solutions</p>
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

          <div>
            <p className="bd-mono text-[10px] text-[hsl(var(--paper))]/35">Company</p>
            <ul className="mt-5 space-y-3">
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

          <div>
            <p className="bd-mono text-[10px] text-[hsl(var(--paper))]/35">Start here</p>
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

        <div className="mt-14 flex flex-col gap-4 border-t border-[hsl(var(--paper))]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="bd-mono text-[10px] text-[hsl(var(--paper))]/35">© {year} Bugdata Investments</p>
          <p className="bd-mono text-[10px] text-[hsl(var(--paper))]/35">Harare, Zimbabwe · Clients worldwide</p>
        </div>
      </div>
    </footer>
  );
}