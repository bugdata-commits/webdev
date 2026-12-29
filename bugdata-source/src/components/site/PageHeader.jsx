import SectionLabel from "@/components/site/SectionLabel";

export default function PageHeader({ label, title, body, children }) {
  return (
    <section className="relative overflow-hidden border-b border-[hsl(var(--paper))]/12">
      <div className="bd-grid-lines pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -top-32 right-0 h-[360px] w-[360px] rounded-full bg-[hsl(var(--mint))]/8 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-14 sm:px-8 lg:px-10 lg:pb-20 lg:pt-24">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="bd-display mt-6 max-w-4xl text-[clamp(2.4rem,5.6vw,4.6rem)] text-[hsl(var(--paper))]">{title}</h1>
        {body ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[hsl(var(--paper))]/55">{body}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}