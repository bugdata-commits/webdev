import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import ContactForm from "@/components/forms/ContactForm";
import { PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/site";

export const Route = createFileRoute("/_site/contact")({
  validateSearch: (search) => ({
    interest: typeof search?.interest === "string" ? search.interest : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Start a project — Bugdata" },
      {
        name: "description",
        content:
          "Tell Bugdata what keeps repeating, stalling or taking time. We reply with a practical first step.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { interest } = Route.useSearch();

  return (
    <>
      <PageHeader
        label="Start a project"
        title={
          <>
            Let us make the
            <br />
            <span className="text-[hsl(var(--paper))]/40">work easier.</span>
          </>
        }
        body="Tell us what keeps repeating, stalling or taking time. We will read it and come back with a practical first step, not a pitch deck. We work with clients in any time zone."
      />

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
            <ContactForm defaultInterest={interest ?? ""} />

            <aside className="space-y-5">
              <div className="border border-[hsl(var(--paper))]/12 p-6">
                <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">Prefer WhatsApp</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-4 flex items-center justify-between gap-4"
                >
                  <span className="text-lg font-medium tracking-tight text-[hsl(var(--paper))]">{PHONE_DISPLAY}</span>
                  <ArrowUpRight className="h-4 w-4 text-[hsl(var(--mint))] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <p className="mt-3 text-xs leading-relaxed text-[hsl(var(--paper))]/45">
                  Voice notes are welcome. Say what the week looks like and where it slows down.
                </p>
              </div>

              <div className="border border-[hsl(var(--paper))]/12 p-6">
                <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">What happens next</p>
                <ol className="mt-4 space-y-3">
                  {[
                    "We read your message and reply within one working day.",
                    "A short call to understand how the work actually runs.",
                    "A written plan with scope and price before anything starts.",
                  ].map((item, i) => (
                    <li key={item} className="flex gap-3 text-xs leading-relaxed text-[hsl(var(--paper))]/55">
                      <span className="bd-mono shrink-0 text-[hsl(var(--mint))]">{String(i + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border border-[hsl(var(--paper))]/12 p-6">
                <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">Good to include</p>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[hsl(var(--paper))]/50">
                  <li>What your business does</li>
                  <li>What keeps getting delayed or repeated</li>
                  <li>Who currently handles it</li>
                  <li>Any deadline you are working towards</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}