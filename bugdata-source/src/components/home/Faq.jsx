import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import SectionHead from "@/components/site/SectionHead";
import { FAQS } from "@/lib/site";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionHead
          label="Good to know"
          title={
            <>
              Clear answers.
              <br />
              <span className="text-[hsl(var(--paper))]/40">Before we start.</span>
            </>
          }
          body="Not sure where to begin? Start with the problem you want to solve. These are the questions we get asked most."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="border-t border-[hsl(var(--paper))]/12">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="border-b border-[hsl(var(--paper))]/12">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-lg font-medium tracking-tight text-[hsl(var(--paper))]">{item.q}</span>
                    <Plus
                      className={`mt-1 h-4 w-4 shrink-0 text-[hsl(var(--paper))]/40 transition-transform duration-300 ${
                        isOpen ? "rotate-45 text-[hsl(var(--mint))]" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl pb-6 text-sm leading-relaxed text-[hsl(var(--paper))]/55">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border border-[hsl(var(--paper))]/12 bg-white/[0.015] p-7">
            <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">Still unsure?</p>
            <p className="mt-4 text-xl font-medium leading-snug tracking-tight text-[hsl(var(--paper))]">
              Describe what keeps getting delayed, repeated or forgotten.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--paper))]/50">
              We will help you find a practical first step, even if it is not a project with us.
            </p>
            <Link
              to="/contact"
              className="bd-mono mt-6 inline-flex items-center gap-2 bg-[hsl(var(--paper))] px-4 py-3 text-[10px] text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--mint))]"
            >
              Ask us a question
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}