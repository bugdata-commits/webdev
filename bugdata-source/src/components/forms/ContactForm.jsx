import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { base44 } from "@/api/base44Client";
import Field, { inputClass } from "@/components/forms/Field";
import { SERVICE_OPTIONS, WHATSAPP_URL } from "@/lib/site";

const EMPTY = {
  full_name: "",
  business_name: "",
  email: "",
  phone: "",
  service_interest: "",
  message: "",
};

export default function ContactForm({ defaultInterest = "" }) {
  const [form, setForm] = useState(() => ({ ...EMPTY, service_interest: defaultInterest }));
  const [state, setState] = useState({ submitting: false, error: "", done: false });

  const interests =
    defaultInterest && !SERVICE_OPTIONS.includes(defaultInterest)
      ? [defaultInterest, ...SERVICE_OPTIONS]
      : SERVICE_OPTIONS;

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  async function submit(event) {
    event.preventDefault();
    if (!form.full_name.trim() || !form.email.trim()) {
      setState({ submitting: false, error: "Please add your name and email so we can reply.", done: false });
      return;
    }
    setState({ submitting: true, error: "", done: false });
    try {
      await base44.entities.Lead.create({ ...form, source: "contact", status: "new" });
      setState({ submitting: false, error: "", done: true });
      setForm({ ...EMPTY, service_interest: defaultInterest });
    } catch (err) {
      setState({
        submitting: false,
        error: "That did not send. Please try again, or message us on WhatsApp.",
        done: false,
      });
    }
  }

  if (state.done) {
    return (
      <div className="border border-[hsl(var(--mint))]/40 bg-[hsl(var(--mint))]/5 p-8">
        <span className="flex h-10 w-10 items-center justify-center bg-[hsl(var(--mint))] text-[hsl(var(--ink))]">
          <Check className="h-5 w-5" />
        </span>
        <h2 className="mt-6 text-2xl font-medium tracking-tight text-[hsl(var(--paper))]">Message received.</h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-[hsl(var(--paper))]/55">
          We will read it and reply with a practical next step. If it is urgent, WhatsApp is faster.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="bd-mono inline-flex items-center gap-2 bg-[hsl(var(--mint))] px-4 py-3 text-[10px] text-[hsl(var(--ink))]"
          >
            Open WhatsApp
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <button
            type="button"
            onClick={() => setState({ submitting: false, error: "", done: false })}
            className="bd-mono border border-[hsl(var(--paper))]/20 px-4 py-3 text-[10px] text-[hsl(var(--paper))]/70 transition-colors hover:border-[hsl(var(--paper))]/50"
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="border border-[hsl(var(--paper))]/12 bg-white/[0.015] p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" required>
          <input className={inputClass} value={form.full_name} onChange={set("full_name")} placeholder="Tendai Moyo" />
        </Field>
        <Field label="Business">
          <input
            className={inputClass}
            value={form.business_name}
            onChange={set("business_name")}
            placeholder="Business or trading name"
          />
        </Field>
        <Field label="Email" required>
          <input
            className={inputClass}
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="you@business.co.zw"
          />
        </Field>
        <Field label="Phone / WhatsApp">
          <input className={inputClass} value={form.phone} onChange={set("phone")} placeholder="+263 ..." />
        </Field>
        <div className="sm:col-span-2">
          <Field label="What do you need help with?">
            <select className={inputClass} value={form.service_interest} onChange={set("service_interest")}>
              <option value="">Choose one (optional)</option>
              {interests.map((option) => (
                <option key={option} value={option} className="bg-[hsl(var(--ink))]">
                  {option}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="What keeps repeating, stalling or taking time?">
            <textarea
              className={`${inputClass} min-h-[130px] resize-y`}
              value={form.message}
              onChange={set("message")}
              placeholder="Tell us what happens in a normal week and where it slows down."
            />
          </Field>
        </div>
      </div>

      {state.error ? <p className="mt-5 text-sm text-[hsl(var(--signal))]">{state.error}</p> : null}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state.submitting}
          className="bd-mono inline-flex items-center gap-3 bg-[hsl(var(--mint))] px-5 py-3.5 text-[10px] text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))] disabled:opacity-60"
        >
          {state.submitting ? "Sending..." : "Send enquiry"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
        <p className="bd-mono text-[9px] text-[hsl(var(--paper))]/30">No obligation · Reply within one working day</p>
      </div>
    </form>
  );
}