export default function AutomationGroups({ groups }) {
  return (
    <div className="grid gap-px bg-[hsl(var(--paper))]/12 md:grid-cols-2 xl:grid-cols-3">
      {groups.map((group) => (
        <section key={group.index} className="bg-[hsl(var(--ink))] p-7">
          <div className="flex items-baseline justify-between gap-4">
            <span className="bd-mono text-[hsl(var(--mint))]">{group.index}</span>
            <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/25">{group.items.length} flows</span>
          </div>
          <h3 className="mt-5 text-lg font-medium tracking-tight text-[hsl(var(--paper))]">{group.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--paper))]/45">{group.blurb}</p>
          <ul className="mt-5 space-y-2.5">
            {group.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[hsl(var(--paper))]/60">
                <span className="mt-[9px] h-1 w-1 shrink-0 bg-[hsl(var(--mint))]" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}