import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Code2, Globe2, MessageCircle, Workflow, Wrench, Check } from "lucide-react";

const WHATSAPP = "https://wa.me/263717051860?text=" + encodeURIComponent("Hi BugData, I'm interested in the 1-on-1 VIP mentorship programme.");

export const Route = createFileRoute("/_site/VIP")({
  head: () => ({
    meta: [
      { title: "VIP 1-on-1 Mentorship | Build with AI — BugData Investments" },
      { name: "description", content: "A practical, hands-on 12-month mentorship in AI-assisted website creation, business automation and digital problem-solving with BugData Investments." },
      { property: "og:title", content: "Build useful things with AI. Learn by doing." },
      { property: "og:description", content: "12 months of practical, 1-on-1 guidance in websites, automations and digital business skills." },
    ],
  }),
  component: VipMentorshipPage,
});

const pillars = [
  { icon: Code2, n: "01", title: "Create websites with AI", body: "Plan, build and publish useful websites for real business needs — from clear landing pages to multi-page business sites." },
  { icon: Workflow, n: "02", title: "Build business automations", body: "Connect everyday tools and create workflows that capture enquiries, organise information and keep follow-ups moving." },
  { icon: Bot, n: "03", title: "Put AI to practical work", body: "Use AI assistants and no-code tools to solve specific problems, reduce repetitive admin and improve customer experiences." },
];

const months = [
  ["01–02", "Get your foundations right", "Understand the tools, the web, AI prompting, hosting, domains and how to turn a business need into a clear project."],
  ["03–04", "Build websites that work", "Create responsive pages, forms and useful business websites. Learn to test, refine and publish your work."],
  ["05–06", "Connect the workflow", "Map business processes and build practical automations for lead capture, notifications, follow-ups and admin."],
  ["07–08", "Add AI to real tasks", "Explore AI assistants, knowledge-based support and human-reviewed workflows that solve defined business problems."],
  ["09–10", "Work on real-world briefs", "Practise scoping, presenting, improving and documenting projects. Build a portfolio that shows what you can actually do."],
  ["11–12", "Prepare to deliver independently", "Learn client communication, project handover, maintenance and how to keep developing your skills after the programme."],
];

const faqs = [
  ["Do I need coding experience?", "No. We start with the foundations and use AI-assisted and no-code tools where they make sense. You will still learn how websites and workflows fit together."],
  ["Is this a group course?", "The programme is designed around 1-on-1 guidance and hands-on work, rather than simply watching recorded lessons."],
  ["Will I make money from this?", "The skills can help you create services and solve business problems, but income is never guaranteed. Results depend on your effort, the quality of your work, your market and your ability to find and serve clients."],
  ["What will I need?", "A laptop or desktop is strongly recommended, a reliable internet connection, time to practise and a willingness to build. We will help you understand the tools as you go."],
  ["How do I get started?", "Message BugData on WhatsApp. We can explain the programme, confirm the current fee and discuss whether the mentorship is a good fit before you commit."],
];

function VipMentorshipPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative isolate border-b border-[hsl(var(--paper))]/12">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/bugdata-honeycomb-desktop.svg')] bg-cover bg-[center_35%] opacity-45" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[hsl(var(--ink))]/35 via-[hsl(var(--ink))]/65 to-[hsl(var(--ink))]" />
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 pb-16 pt-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10 lg:pb-28 lg:pt-24">
          <div className="text-center lg:text-left">
            <p className="bd-mono inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[hsl(var(--mint))]">
              <span className="h-2 w-2 bg-[hsl(var(--mint))]" /> BugData VIP mentorship
            </p>
            <h1 className="bd-display mx-auto mt-7 max-w-4xl text-[clamp(2.8rem,8vw,6.4rem)] leading-[0.98] tracking-[-0.055em] text-[hsl(var(--paper))] lg:mx-0">
              Learn to build.
              <br />Learn to solve.
              <br /><span className="text-[hsl(var(--mint))]">Build your future.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[hsl(var(--paper))]/72 sm:text-lg lg:mx-0">
              A practical, 1-on-1 mentorship for people who want to use AI to create websites, build useful business automations and develop digital skills through real hands-on work.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="group inline-flex min-h-14 items-center justify-center gap-3 bg-[hsl(var(--mint))] px-6 py-4 text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))]">
                <span className="bd-mono text-[11px] font-semibold uppercase tracking-[0.16em]">Apply for VIP mentorship</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
              <a href="#programme" className="inline-flex min-h-14 items-center justify-center gap-3 border border-[hsl(var(--paper))]/25 px-6 py-4 text-[hsl(var(--paper))] transition-colors hover:border-[hsl(var(--mint))]">
                <span className="bd-mono text-[11px] uppercase tracking-[0.16em]">Explore the programme</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
            <p className="bd-mono mt-6 text-[9px] uppercase tracking-[0.16em] text-[hsl(var(--paper))]/40">Built in Zimbabwe · Skills for a worldwide market</p>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-full bg-[hsl(var(--mint))]/10 blur-3xl" />
            <div className="relative border border-[hsl(var(--mint))]/30 bg-[hsl(var(--ink))]/75 p-5 shadow-2xl backdrop-blur sm:p-7">
              <div className="flex items-center justify-between border-b border-[hsl(var(--paper))]/12 pb-4">
                <span className="bd-mono text-[9px] uppercase tracking-[0.22em] text-[hsl(var(--paper))]/55">The learning model</span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-[hsl(var(--mint))]" />
              </div>
              <div className="grid grid-cols-2 gap-3 py-5">
                <div className="min-h-32 border border-[hsl(var(--paper))]/12 bg-[hsl(var(--paper))]/[0.03] p-4">
                  <Code2 className="h-6 w-6 text-[hsl(var(--mint))]" />
                  <p className="bd-mono mt-8 text-[10px] text-[hsl(var(--paper))]">WEBSITES</p>
                  <p className="mt-1 text-xs text-[hsl(var(--paper))]/45">Design · Build · Publish</p>
                </div>
                <div className="min-h-32 border border-[hsl(var(--paper))]/12 bg-[hsl(var(--paper))]/[0.03] p-4">
                  <Workflow className="h-6 w-6 text-[hsl(var(--mint))]" />
                  <p className="bd-mono mt-8 text-[10px] text-[hsl(var(--paper))]">AUTOMATION</p>
                  <p className="mt-1 text-xs text-[hsl(var(--paper))]/45">Connect · Simplify · Improve</p>
                </div>
                <div className="min-h-32 border border-[hsl(var(--paper))]/12 bg-[hsl(var(--paper))]/[0.03] p-4">
                  <Bot className="h-6 w-6 text-[hsl(var(--mint))]" />
                  <p className="bd-mono mt-8 text-[10px] text-[hsl(var(--paper))]">AI TOOLS</p>
                  <p className="mt-1 text-xs text-[hsl(var(--paper))]/45">Assist · Create · Support</p>
                </div>
                <div className="min-h-32 border border-[hsl(var(--mint))]/35 bg-[hsl(var(--mint))]/[0.07] p-4">
                  <Wrench className="h-6 w-6 text-[hsl(var(--mint))]" />
                  <p className="bd-mono mt-8 text-[10px] text-[hsl(var(--paper))]">REAL PRACTICE</p>
                  <p className="mt-1 text-xs text-[hsl(var(--paper))]/45">Make things that work</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[hsl(var(--paper))]/12 pt-4">
                <span className="bd-mono text-[9px] uppercase tracking-[0.16em] text-[hsl(var(--paper))]/45">Guided, not just watched</span>
                <span className="bd-mono text-[10px] text-[hsl(var(--mint))]">01 : 01</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[hsl(var(--paper))]/12 bg-[hsl(var(--mint))] text-[hsl(var(--ink))]">
        <div className="mx-auto grid max-w-[1400px] gap-6 px-5 py-7 text-center sm:grid-cols-4 sm:px-8 lg:px-10">
          <div><p className="bd-mono text-[9px] uppercase tracking-[0.2em] opacity-65">Format</p><p className="mt-2 text-xl font-semibold">1-on-1 guidance</p></div>
          <div><p className="bd-mono text-[9px] uppercase tracking-[0.2em] opacity-65">Duration</p><p className="mt-2 text-xl font-semibold">12-month journey</p></div>
          <div><p className="bd-mono text-[9px] uppercase tracking-[0.2em] opacity-65">Approach</p><p className="mt-2 text-xl font-semibold">Learn by building</p></div>
          <div><p className="bd-mono text-[9px] uppercase tracking-[0.2em] opacity-65">Programme fee</p><p className="mt-2 text-2xl font-bold">US$49.97</p></div>
        </div>
      </section>
        <div className="mx-auto grid max-w-[1400px] gap-6 px-5 py-7 text-center sm:grid-cols-3 sm:px-8 lg:px-10">
          <div><p className="bd-mono text-[9px] uppercase tracking-[0.2em] opacity-65">Format</p><p className="mt-2 text-xl font-semibold">1-on-1 guidance</p></div>
          <div><p className="bd-mono text-[9px] uppercase tracking-[0.2em] opacity-65">Duration</p><p className="mt-2 text-xl font-semibold">12-month journey</p></div>
          <div><p className="bd-mono text-[9px] uppercase tracking-[0.2em] opacity-65">Approach</p><p className="mt-2 text-xl font-semibold">Learn by building</p></div>
        </div>
      </section>

      <section className="border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="bd-mono text-[10px] uppercase tracking-[0.24em] text-[hsl(var(--mint))]">The opportunity</p>
              <h2 className="bd-display mt-5 text-[clamp(2.1rem,5vw,4rem)] leading-tight">Don't just use AI. Learn what you can build with it.</h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-[hsl(var(--paper))]/65">
              <p>Businesses need clear websites, faster ways to handle enquiries and less repetitive admin. Many of those problems can be improved with thoughtful digital tools and automation.</p>
              <p>This mentorship helps you learn the practical skills behind that work — so you can create useful things, explain their value and keep improving them.</p>
              <p className="text-[hsl(var(--paper))]">The goal is capability, confidence and a portfolio of work — not promises of overnight income.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[hsl(var(--paper))]/12" id="skills">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="bd-mono text-[10px] uppercase tracking-[0.24em] text-[hsl(var(--mint))]">Three practical skill pillars</p>
            <h2 className="bd-display mt-5 text-[clamp(2.2rem,5vw,4rem)]">Skills you can put to work.</h2>
            <p className="mt-5 text-sm leading-relaxed text-[hsl(var(--paper))]/55 sm:text-base">Learn the tools, understand the problem and build a solution someone can actually use.</p>
          </div>
          <div className="mt-12 grid gap-px bg-[hsl(var(--paper))]/12 md:grid-cols-3">
            {pillars.map(({ icon: Icon, n, title, body }) => (
              <article key={n} className="bg-[hsl(var(--ink))] p-7 sm:p-9">
                <div className="flex items-center justify-between"><Icon className="h-7 w-7 text-[hsl(var(--mint))]" /><span className="bd-mono text-xs text-[hsl(var(--paper))]/30">{n}</span></div>
                <h3 className="bd-display mt-12 text-2xl">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--paper))]/55">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="programme" className="border-b border-[hsl(var(--paper))]/12 bg-[hsl(var(--paper))]/[0.02]">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="bd-mono text-[10px] uppercase tracking-[0.24em] text-[hsl(var(--mint))]">Your 12-month roadmap</p>
            <h2 className="bd-display mt-5 text-[clamp(2.2rem,5vw,4rem)]">A year of learning by doing.</h2>
            <p className="mt-5 text-sm leading-relaxed text-[hsl(var(--paper))]/55 sm:text-base">A suggested progression from foundations to independent project delivery. The pace and exact projects can be adapted as your skills develop.</p>
          </div>
          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {months.map(([period, title, body]) => (
              <article key={period} className="grid gap-4 border border-[hsl(var(--paper))]/12 p-6 sm:grid-cols-[78px_1fr] sm:p-7">
                <p className="bd-mono text-sm text-[hsl(var(--mint))]">{period}</p>
                <div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-[hsl(var(--paper))]/55">{body}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-24">
          <div>
            <p className="bd-mono text-[10px] uppercase tracking-[0.24em] text-[hsl(var(--mint))]">How mentorship works</p>
            <h2 className="bd-display mt-5 text-[clamp(2.2rem,5vw,4rem)]">You build. We guide. You improve.</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[hsl(var(--paper))]/55">This is not a folder of videos you are left to finish alone. The emphasis is on guided practice, feedback and learning to work through real problems.</p>
          </div>
          <div className="space-y-0">
            {[
              ["01", "Understand the task", "Break a business problem into a clear, achievable outcome."],
              ["02", "Build it together", "Use AI and practical tools to create a working first version."],
              ["03", "Test and refine", "Find what breaks, improve the experience and make it more reliable."],
              ["04", "Explain the value", "Learn to present your work clearly and hand it over responsibly."],
            ].map(([n, title, body]) => <div key={n} className="flex gap-5 border-b border-[hsl(var(--paper))]/12 py-5"><span className="bd-mono pt-1 text-xs text-[hsl(var(--mint))]">{n}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[hsl(var(--paper))]/50">{body}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="bd-mono text-[10px] uppercase tracking-[0.24em] text-[hsl(var(--mint))]">Who it's for</p>
              <h2 className="bd-display mt-5 text-[clamp(2.1rem,5vw,3.6rem)]">For curious people ready to do the work.</h2>
              <ul className="mt-7 space-y-4">
                {["Beginners who want a practical entry into AI-assisted digital work.", "Creators who want to build websites and useful tools, not just experiment with prompts.", "Problem-solvers interested in helping businesses reduce repetitive work.", "People prepared to practise consistently and learn through feedback."].map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed text-[hsl(var(--paper))]/65"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--mint))]" />{item}</li>)}
              </ul>
            </div>
            <div className="border border-[hsl(var(--mint))]/30 bg-[hsl(var(--mint))]/[0.05] p-7 sm:p-9">
              <p className="bd-mono text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--mint))]">Come ready to build</p>
              <h3 className="bd-display mt-5 text-3xl">A laptop. Internet. Curiosity. Consistent practice.</h3>
              <p className="mt-5 text-sm leading-relaxed text-[hsl(var(--paper))]/55">You do not need to know everything before you begin. You do need to show up, ask questions, practise and work through the challenges.</p>
              <div className="mt-7 flex items-start gap-3 border-t border-[hsl(var(--paper))]/12 pt-5"><Globe2 className="mt-0.5 h-5 w-5 text-[hsl(var(--mint))]" /><p className="text-xs leading-relaxed text-[hsl(var(--paper))]/55">Learn from Zimbabwe. Build skills you can apply to businesses locally and internationally.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[hsl(var(--paper))]/12">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
          <p className="bd-mono text-center text-[10px] uppercase tracking-[0.24em] text-[hsl(var(--mint))]">Questions, answered</p>
          <h2 className="bd-display mt-5 text-center text-[clamp(2.2rem,5vw,3.8rem)]">Before you get started.</h2>
          <div className="mt-10 divide-y divide-[hsl(var(--paper))]/12 border-y border-[hsl(var(--paper))]/12">
            {faqs.map(([q, a]) => <details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left font-medium marker:hidden"><span>{q}</span><span className="bd-mono text-lg text-[hsl(var(--mint))] transition-transform group-open:rotate-45">+</span></summary><p className="max-w-3xl pt-4 text-sm leading-relaxed text-[hsl(var(--paper))]/55">{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[hsl(var(--mint))] text-[hsl(var(--ink))]">
        <div className="pointer-events-none absolute inset-0 bg-[url('/images/bugdata-honeycomb-mobile.svg')] bg-cover bg-center opacity-15" />
        <div className="relative mx-auto max-w-5xl px-5 py-16 text-center sm:px-8 lg:py-24">
          <p className="bd-mono text-[10px] uppercase tracking-[0.24em] opacity-65">Your next step starts here</p>
          <h2 className="bd-display mt-5 text-[clamp(2.5rem,6vw,5rem)] leading-[1.02]">Turn curiosity into capability.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed opacity-75">Tell us what you want to learn and what you hope to build. We'll talk through the mentorship and the next steps with you.</p>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-9 inline-flex min-h-14 items-center justify-center gap-3 bg-[hsl(var(--ink))] px-7 py-4 text-[hsl(var(--paper))] transition-transform hover:-translate-y-1"><MessageCircle className="h-4 w-4" /><span className="bd-mono text-[11px] uppercase tracking-[0.16em]">Chat with BugData on WhatsApp</span><ArrowRight className="h-4 w-4" /></a>
          <p className="bd-mono mt-6 text-[9px] uppercase tracking-[0.12em] opacity-55">No income guarantees · Practical skills through guided work</p>
        </div>
      </section>
    </div>
  );
}
