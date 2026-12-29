export const inputClass =
  "w-full border border-[hsl(var(--paper))]/15 bg-white/[0.02] px-4 py-3 text-sm text-[hsl(var(--paper))] placeholder:text-[hsl(var(--paper))]/25 transition-colors focus:border-[hsl(var(--mint))] focus:outline-none";

export default function Field({ label, hint, error, required, children }) {
  return (
    <label className="block">
      <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/40">
        {label}
        {required ? " *" : ""}
      </span>
      <span className="mt-2 block">{children}</span>
      {error ? <span className="mt-1.5 block text-[11px] text-[hsl(var(--signal))]">{error}</span> : null}
      {hint ? <span className="mt-1.5 block text-[11px] text-[hsl(var(--paper))]/35">{hint}</span> : null}
    </label>
  );
}