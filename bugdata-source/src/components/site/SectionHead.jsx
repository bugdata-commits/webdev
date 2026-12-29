import { cn } from "@/lib/utils";
import SectionLabel from "@/components/site/SectionLabel";

export default function SectionHead({ label, title, body, theme = "ink", className = "" }) {
  const isInk = theme === "ink";
  return (
    <div className={cn("grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14", className)}>
      <div>
        <SectionLabel theme={theme}>{label}</SectionLabel>
        <h2
          className={cn(
            "bd-display mt-6 text-[clamp(2rem,4.4vw,3.6rem)]",
            isInk ? "text-[hsl(var(--paper))]" : "text-[hsl(var(--ink))]",
          )}
        >
          {title}
        </h2>
      </div>
      {body ? (
        <p
          className={cn(
            "max-w-md text-base leading-relaxed",
            isInk ? "text-[hsl(var(--paper))]/55" : "text-[hsl(var(--ink))]/60",
          )}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}