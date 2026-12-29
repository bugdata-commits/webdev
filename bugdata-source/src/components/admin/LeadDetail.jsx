import { useEffect, useState } from "react";
import { ArrowUpRight, Trash2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { inputClass } from "@/components/forms/Field";

const STATUSES = ["new", "contacted", "proposal", "won", "lost"];

export default function LeadDetail({ lead, onChanged, onDeleted }) {
  const [status, setStatus] = useState(lead.status || "new");
  const [notes, setNotes] = useState(lead.admin_notes || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setStatus(lead.status || "new");
    setNotes(lead.admin_notes || "");
    setError("");
  }, [lead.id, lead.status, lead.admin_notes]);

  async function save() {
    setSaving(true);
    setError("");
    try {
      await base44.entities.Lead.update(lead.id, { status, admin_notes: notes });
      await onChanged();
    } catch (err) {
      setError("Could not save. Try again.");
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!window.confirm("Delete this enquiry permanently?")) return;
    try {
      await base44.entities.Lead.delete(lead.id);
      onDeleted();
    } catch (err) {
      setError("Could not delete this enquiry.");
    }
  }

  const created = lead.created_date
    ? new Date(lead.created_date).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })
    : "";

  const rows = [
    ["Business", lead.business_name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Service", lead.service_interest],
    ["Team", lead.team_size],
    ["Source", lead.source],
    ["Received", created],
  ];

  return (
    <div className="border border-[hsl(var(--paper))]/12 bg-white/[0.015]">
      <div className="border-b border-[hsl(var(--paper))]/10 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="bd-mono text-[9px] text-[hsl(var(--mint))]">{lead.source}</p>
            <h2 className="mt-2 text-2xl font-medium tracking-tight text-[hsl(var(--paper))]">{lead.full_name}</h2>
          </div>
          <button
            type="button"
            onClick={remove}
            aria-label="Delete enquiry"
            className="flex h-9 w-9 items-center justify-center border border-[hsl(var(--paper))]/15 text-[hsl(var(--paper))]/40 transition-colors hover:border-[hsl(var(--signal))] hover:text-[hsl(var(--signal))]"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="divide-y divide-[hsl(var(--paper))]/8 p-6">
        <div className="pb-5">
          <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">What they said</p>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[hsl(var(--paper))]/70">
            {lead.bottleneck || lead.message || "No detail given."}
          </p>
        </div>

        <dl className="grid gap-3 py-5">
          {rows
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label} className="grid grid-cols-[90px_1fr] gap-3">
                <dt className="bd-mono text-[9px] text-[hsl(var(--paper))]/30">{label}</dt>
                <dd className="break-words text-sm text-[hsl(var(--paper))]/70">{value}</dd>
              </div>
            ))}
        </dl>

        <div className="pt-5">
          <label className="bd-mono block text-[9px] text-[hsl(var(--paper))]/35">Status</label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {STATUSES.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setStatus(option)}
                className={`bd-mono border px-3 py-2 text-[9px] capitalize transition-colors ${
                  status === option
                    ? "border-[hsl(var(--mint))] bg-[hsl(var(--mint))] text-[hsl(var(--ink))]"
                    : "border-[hsl(var(--paper))]/15 text-[hsl(var(--paper))]/55 hover:border-[hsl(var(--paper))]/40"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-5">
          <label htmlFor="admin-notes" className="bd-mono block text-[9px] text-[hsl(var(--paper))]/35">
            Internal notes
          </label>
          <textarea
            id="admin-notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Call summary, next step, who owns it."
            className={`${inputClass} mt-2 min-h-[100px] resize-y`}
          />
        </div>

        {error ? <p className="pt-4 text-sm text-[hsl(var(--signal))]">{error}</p> : null}

        <div className="flex flex-wrap items-center gap-3 pt-5">
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="bd-mono bg-[hsl(var(--mint))] px-4 py-3 text-[10px] text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))] disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
          {lead.email ? (
            <a
              href={`mailto:${lead.email}`}
              className="bd-mono inline-flex items-center gap-2 border border-[hsl(var(--paper))]/15 px-4 py-3 text-[10px] text-[hsl(var(--paper))]/60 transition-colors hover:border-[hsl(var(--paper))]/40"
            >
              Reply by email
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}