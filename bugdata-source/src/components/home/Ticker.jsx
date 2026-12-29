const ITEMS = [
  "Save time",
  "Cut costs",
  "Eliminate waste",
  "Capture enquiries",
  "Automate follow-up",
  "Reduce admin",
  "Grow faster",
];

export default function Ticker() {
  return (
    <div className="relative overflow-hidden border-y border-[hsl(var(--ink))]/10 bg-[hsl(var(--mint))] py-3 text-[hsl(var(--ink))]">
      <div className="bd-marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {[0, 1].map((pass) => (
          <div key={pass} className="flex items-center gap-8" aria-hidden={pass === 1}>
            {ITEMS.map((item) => (
              <span key={item} className="flex items-center gap-8">
                <span className="bd-mono text-[10px] font-medium">{item}</span>
                <span className="h-1 w-1 bg-[hsl(var(--ink))]/50" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}