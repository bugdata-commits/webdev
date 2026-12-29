import { useCallback, useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, RefreshCw, Search } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import LeadDetail from "@/components/admin/LeadDetail";
import { inputClass } from "@/components/forms/Field";

export const Route = createFileRoute("/_authed/admin")({
  ssr: false,
  head: () => ({ meta: [{ title: "Enquiries — Bugdata" }] }),
  component: AdminPage,
});

const FILTERS = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "proposal", label: "Proposal" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
];

function AdminPage() {
  const { user, isLoadingAuth } = useAuth();
  const [leads, setLeads] = useState([]);
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const [page, aggregate] = await Promise.all([
        base44.entities.Lead.list({ sort: "-created_date", limit: 200 }),
        base44.entities.Lead.aggregate({ groupBy: "status" }),
      ]);
      setLeads(page.items ?? []);
      const next = {};
      (aggregate.rows ?? []).forEach((row) => {
        next[row.status] = row.count;
      });
      setCounts(next);
    } catch (err) {
      setError("Could not load enquiries.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return leads.filter((lead) => {
      if (status !== "all" && lead.status !== status) return false;
      if (!term) return true;
      return [lead.full_name, lead.business_name, lead.email, lead.bottleneck]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term));
    });
  }, [leads, status, query]);

  const selected = filtered.find((lead) => lead.id === selectedId) ?? filtered[0] ?? null;
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);

  if (isLoadingAuth) {
    return (
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-10">
        <p className="bd-mono text-[10px] text-[hsl(var(--paper))]/40">Loading...</p>
      </div>
    );
  }

  if (user && user.role !== "admin") {
    return (
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-10">
        <p className="bd-mono text-[9px] text-[hsl(var(--mint))]">Restricted</p>
        <h1 className="bd-display mt-4 text-4xl text-[hsl(var(--paper))]">This area is for Bugdata staff.</h1>
        <p className="mt-4 max-w-md text-sm text-[hsl(var(--paper))]/55">
          Ask the account owner to make you an admin if you need to review enquiries.
        </p>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="bd-mono text-[9px] text-[hsl(var(--mint))]">Enquiries</p>
            <h1 className="bd-display mt-3 text-[clamp(2rem,4vw,3rem)] text-[hsl(var(--paper))]">
              {total} in the pipeline
            </h1>
          </div>
          <button
            type="button"
            onClick={load}
            className="bd-mono inline-flex items-center gap-2 border border-[hsl(var(--paper))]/15 px-4 py-2.5 text-[10px] text-[hsl(var(--paper))]/60 transition-colors hover:border-[hsl(var(--paper))]/40"
          >
            <RefreshCw className="h-3 w-3" />
            Refresh
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((filter) => {
              const count = filter.value === "all" ? total : counts[filter.value] || 0;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setStatus(filter.value)}
                  className={`bd-mono border px-3 py-2 text-[9px] transition-colors ${
                    status === filter.value
                      ? "border-[hsl(var(--mint))] bg-[hsl(var(--mint))] text-[hsl(var(--ink))]"
                      : "border-[hsl(var(--paper))]/15 text-[hsl(var(--paper))]/55 hover:border-[hsl(var(--paper))]/40"
                  }`}
                >
                  {filter.label} {count}
                </button>
              );
            })}
          </div>

          <div className="relative lg:w-72">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[hsl(var(--paper))]/30" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, business, email"
              className={`${inputClass} py-2.5 pl-9`}
            />
          </div>
        </div>

        {error ? <p className="mt-6 text-sm text-[hsl(var(--signal))]">{error}</p> : null}

        {loading ? (
          <p className="bd-mono mt-10 text-[10px] text-[hsl(var(--paper))]/35">Loading enquiries...</p>
        ) : filtered.length === 0 ? (
          <div className="mt-10 border border-[hsl(var(--paper))]/12 p-10 text-center">
            <p className="text-lg font-medium text-[hsl(var(--paper))]">Nothing here yet.</p>
            <p className="mt-2 text-sm text-[hsl(var(--paper))]/45">
              Enquiries from the contact form and business diagnosis will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <ul className="divide-y divide-[hsl(var(--paper))]/10 border-y border-[hsl(var(--paper))]/10">
              {filtered.map((lead) => {
                const active = selected?.id === lead.id;
                return (
                  <li key={lead.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(lead.id)}
                      className={`group flex w-full items-center gap-4 py-4 text-left transition-colors ${
                        active ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 ${
                          lead.status === "new"
                            ? "bg-[hsl(var(--mint))]"
                            : lead.status === "won"
                              ? "bg-emerald-400"
                              : lead.status === "lost"
                                ? "bg-[hsl(var(--paper))]/20"
                                : "bg-amber-300"
                        }`}
                      />
                      <span className="min-w-0 flex-1 px-2">
                        <span className="block truncate text-sm font-medium text-[hsl(var(--paper))]">
                          {lead.full_name}
                          {lead.business_name ? (
                            <span className="text-[hsl(var(--paper))]/40"> · {lead.business_name}</span>
                          ) : null}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-[hsl(var(--paper))]/40">
                          {lead.bottleneck || lead.message || "No detail given"}
                        </span>
                      </span>
                      <span className="bd-mono hidden shrink-0 text-[9px] capitalize text-[hsl(var(--paper))]/35 sm:block">
                        {lead.status}
                      </span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                          active ? "text-[hsl(var(--mint))]" : "text-[hsl(var(--paper))]/20"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            {selected ? (
              <LeadDetail
                lead={selected}
                onChanged={load}
                onDeleted={() => {
                  setSelectedId(null);
                  load();
                }}
              />
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}