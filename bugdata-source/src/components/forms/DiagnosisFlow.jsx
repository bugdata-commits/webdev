import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { base44 } from "@/api/base44Client";
import Field, { inputClass } from "@/components/forms/Field";
import { DIAGNOSIS_DRAGS, TEAM_SIZES, WHATSAPP_URL } from "@/lib/site";

const STEPS = ["The drag", "The business", "Reach you", "Review"];

const SERVICE_BY_DRAG = {
  enquiries: "Automation and operations",
  admin: "Automation and operations",
  discovery: "Website or digital foundation",
  other: "Not sure yet — help me choose",
};

export default function DiagnosisFlow() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    drag: "",
    detail: "",
    business_name: "",
    team_size: "",
    full_name: "",
    email: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const set = (key, value) => setAnswers((prev) => ({ ...prev, [key]: value }));
  const dragLabel = DIAGNOSIS_DRAGS.find((item) => item.value === answers.drag)?.label || "";

  function next() {
    setError("");
    if (step === 0 && !answers.drag) {
      setError("Pick the one that sounds most familiar.");
      return;
    }
    if (step === 2) {
      if (!answers.full_name.trim()) {
        setError("We need a name to reply to.");
        return;
      }
      if (!answers.email.trim()) {
        setError("Add an email address so we can send the diagnosis.");
        return;
      }
    }
    setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
  }

  async function submit() {
    setSubmitting(true);
    setError("");
    try {
      await base44.entities.Lead.create({
        full_name: answers.full_name.trim(),
        business_name: answers.business_name.trim(),
        email: answers.email.trim(),
        phone: answers.phone.trim(),
        service_interest: SERVICE_BY_DRAG[answers.drag] || "",
        bottleneck: answers.detail.trim() || dragLabel,
        team_size: answers.team_size,
        message: `Diagnosis — biggest drag: ${dragLabel}. ${answers.detail.trim()}`,
        source: "diagnosis",
        status: "new",
      });
      setDone(true);
    } catch (err) {
      setError("That did not send. Please try again, or message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="border border-[hsl(var(--mint))]/40 bg-[hsl(var(--mint))]/5 p-8 sm:p-10">
        <span className="flex h-11 w-11 items-center justify-center bg-[hsl(var(--mint))] text-[hsl(var(--ink))]">
          <Check className="h-5 w-5" />
        </span>
        <h2 className="bd-display mt-7 text-[clamp(1.8rem,3.4vw,2.6rem)] text-[hsl(var(--paper))]">
          Diagnosis received.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[hsl(var(--paper))]/55">
          We will read what you described, look at where the work is likely stalling, and come back with one practical
          first step. Usually within one working day.
        </p>
        <div className="mt-7 grid gap-px border border-[hsl(var(--paper))]/12 bg-[hsl(var(--paper))]/10 sm:grid-cols-3">
          {[
            { label: "Step 01", text: "We read your answers" },
            { label: "Step 02", text: "We map the likely cause" },
            { label: "Step 03", text: "You get a first move" },
          ].map((item) => (
            <div key={item.label} className="bg-[hsl(var(--ink))] p-4">
              <p className="bd-mono text-[9px] text-[hsl(var(--mint))]">{item.label}</p>
              <p className="mt-2 text-sm text-[hsl(var(--paper))]/65">{item.text}</p>
            </div>
          ))}
        </div>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="bd-mono mt-7 inline-flex items-center gap-2 bg-[hsl(var(--mint))] px-5 py-3.5 text-[10px] text-[hsl(var(--ink))]"
        >
          Continue on WhatsApp
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="border border-[hsl(var(--paper))]/12 bg-white/[0.015]">
      <div className="flex items-center justify-between border-b border-[hsl(var(--paper))]/10 px-6 py-4">
        <span className="bd-mono text-[9px] text-[hsl(var(--paper))]/40">
          Step {String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
        </span>
        <div className="flex gap-1">
          {STEPS.map((label, i) => (
            <span
              key={label}
              className={`h-1 w-8 transition-colors ${i <= step ? "bg-[hsl(var(--mint))]" : "bg-[hsl(var(--paper))]/15"}`}
            />
          ))}
        </div>
        <span className="bd-mono hidden text-[9px] text-[hsl(var(--paper))]/40 sm:block">{STEPS[step]}</span>
      </div>

      <div className="p-6 sm:p-8">
        {step === 0 && (
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-[hsl(var(--paper))]">
              Where does the time actually go?
            </h2>
            <p className="mt-2 text-sm text-[hsl(var(--paper))]/50">Pick the one that sounds most like your week.</p>
            <div className="mt-6 grid gap-2">
              {DIAGNOSIS_DRAGS.map((item) => {
                const active = answers.drag === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => set("drag", item.value)}
                    className={`flex items-start justify-between gap-4 border p-4 text-left transition-colors ${
                      active
                        ? "border-[hsl(var(--mint))] bg-[hsl(var(--mint))]/10"
                        : "border-[hsl(var(--paper))]/15 hover:border-[hsl(var(--paper))]/35"
                    }`}
                  >
                    <span>
                      <span className="block text-sm font-medium text-[hsl(var(--paper))]">{item.label}</span>
                      <span className="mt-1 block text-xs text-[hsl(var(--paper))]/45">{item.hint}</span>
                    </span>
                    <span
                      className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center border ${
                        active ? "border-[hsl(var(--mint))] bg-[hsl(var(--mint))]" : "border-[hsl(var(--paper))]/30"
                      }`}
                    >
                      {active ? <Check className="h-3 w-3 text-[hsl(var(--ink))]" /> : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-[hsl(var(--paper))]">A little context.</h2>
            <p className="mt-2 text-sm text-[hsl(var(--paper))]/50">
              Enough for us to judge what fits your capacity. Keep it short.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Business name">
                <input
                  className={inputClass}
                  value={answers.business_name}
                  onChange={(e) => set("business_name", e.target.value)}
                  placeholder="Trading name"
                />
              </Field>
              <Field label="Team size">
                <select
                  className={inputClass}
                  value={answers.team_size}
                  onChange={(e) => set("team_size", e.target.value)}
                >
                  <option value="">Choose one</option>
                  {TEAM_SIZES.map((size) => (
                    <option key={size} value={size} className="bg-[hsl(var(--ink))]">
                      {size}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="What happens in a normal week?" hint="Optional, but it helps.">
                  <textarea
                    className={`${inputClass} min-h-[120px] resize-y`}
                    value={answers.detail}
                    onChange={(e) => set("detail", e.target.value)}
                    placeholder="For example: enquiries come through WhatsApp and Facebook, someone copies them into a book, quotes go out late."
                  />
                </Field>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-[hsl(var(--paper))]">Where do we send it?</h2>
            <p className="mt-2 text-sm text-[hsl(var(--paper))]/50">
              One reply with a practical first step. No sales sequence.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Your name" required>
                <input
                  className={inputClass}
                  value={answers.full_name}
                  onChange={(e) => set("full_name", e.target.value)}
                  placeholder="Tendai Moyo"
                />
              </Field>
              <Field label="Email" required>
                <input
                  className={inputClass}
                  type="email"
                  value={answers.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="you@business.co.zw"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Phone / WhatsApp" hint="Faster if the answer is easier to say than type.">
                  <input
                    className={inputClass}
                    value={answers.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="+263 ..."
                  />
                </Field>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-[hsl(var(--paper))]">Check and send.</h2>
            <p className="mt-2 text-sm text-[hsl(var(--paper))]/50">Nothing is charged and nothing is committed.</p>
            <dl className="mt-6 divide-y divide-[hsl(var(--paper))]/10 border-y border-[hsl(var(--paper))]/10">
              {[
                ["Biggest drag", dragLabel],
                ["Business", answers.business_name || "Not given"],
                ["Team", answers.team_size || "Not given"],
                ["Detail", answers.detail || "Not given"],
                ["Contact", `${answers.full_name} · ${answers.email}`],
                ["Phone", answers.phone || "Not given"],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr] sm:gap-4">
                  <dt className="bd-mono text-[9px] text-[hsl(var(--paper))]/35">{label}</dt>
                  <dd className="text-sm text-[hsl(var(--paper))]/70">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {error ? <p className="mt-5 text-sm text-[hsl(var(--signal))]">{error}</p> : null}

        <div className="mt-7 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              setError("");
              setStep((prev) => Math.max(prev - 1, 0));
            }}
            disabled={step === 0}
            className="bd-mono inline-flex items-center gap-2 text-[10px] text-[hsl(var(--paper))]/45 transition-colors hover:text-[hsl(var(--paper))] disabled:opacity-30"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={next}
              className="bd-mono inline-flex items-center gap-3 bg-[hsl(var(--mint))] px-5 py-3.5 text-[10px] text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))]"
            >
              Continue
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={submitting}
              className="bd-mono inline-flex items-center gap-3 bg-[hsl(var(--mint))] px-5 py-3.5 text-[10px] text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--paper))] disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send diagnosis"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}