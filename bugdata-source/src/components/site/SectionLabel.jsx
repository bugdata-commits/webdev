import { cn } from "@/lib/utils";

export default function SectionLabel({ children, theme = "ink", className = "" }) {
  const isInk = theme === "ink";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="h-1.5 w-1.5 bg-[hsl(var(--mint))]" />
      <span className={cn("bd-mono", isInk ? "text-[hsl(var(--paper))]/55" : "text-[hsl(var(--ink))]/55")}>
        {children}
      </span>
    </div>
  );
}