import { FormEvent, useState } from "react";
import { Link } from "wouter";
import { CheckCircle2, Send } from "lucide-react";

const SERVICE_OPTIONS = ["Website development","Web application","AI assistant or agent","Workflow automation","Digital marketing","SEO/GEO","Hosting and maintenance","Branding and creative design","Other"];
const SUPABASE_URL = "https://maadakjelhkbqgkbwxsy.supabase.co";
const SUPABASE_KEY = "sb_publishable_j7xyX42Imo_I3rDb3n6oIg_Lkvh6F9N";

async function submitLead(payload: Record<string, unknown>) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/bugdata_website_leads`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(detail || `Enquiry submission failed (${response.status})`);
  }
}

export function Contact() {
  const [services, setServices] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [err, setErr] = useState("");
  function toggle(service: string) {
    setServices((prev) => prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]);
  }
  async function handle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErr("");
    setSuccess(false);
    if (services.length === 0) {
      setErr("Choose at least one service so we know how to help.");
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    try {
      await submitLead({
        full_name: String(data.get("contactName") || "").trim(),
        business_name: String(data.get("businessName") || "").trim(),
        email: String(data.get("email") || "").trim(),
        phone: String(data.get("phone") || "").trim(),
        service_interest: services.join(", "),
        message: String(data.get("problem") || "").trim(),
        bottleneck: String(data.get("outcome") || "").trim(),
        team_size: String(data.get("businessType") || "").trim(),
        source: "website_contact",
        status: "new",
      });
      form.reset();
      setServices([]);
      setSuccess(true);
    } catch {
      setErr("We could not save your enquiry. Please try again or contact us directly on WhatsApp at +263 71 705 1860.");
    } finally {
      setBusy(false);
    }
  }
  return <>
    <section className="page-intro container"><span className="eyebrow">START A PROJECT</span><h1>Let's make the<br/><em>work easier.</em></h1><p>Tell us what keeps repeating, stalling or taking time. Your enquiry is sent securely to Bugdata so we can follow up with a practical next step.</p></section>
    <div className="container contact-layout">
      <aside className="contact-aside">
        <span className="eyebrow">WHAT HAPPENS NEXT</span><h2>A useful first conversation.</h2>
        <p>We review your enquiry and get back to you with a practical next step. No pitch deck, no obligation.</p>
        <div className="contact-detail"><span>CALL OR WHATSAPP</span><a href="tel:+263717051860">+263 71 705 1860</a><a href="https://wa.me/263717051860" target="_blank" rel="noreferrer">Message on WhatsApp</a></div>
        <div className="privacy-mini">Your details are used to respond to this business enquiry. Do not include passwords, payment details or sensitive personal information.</div>
      </aside>
      <form className="enquiry-form" onSubmit={handle}>
        <div className="form-heading"><span>PROJECT ENQUIRY</span><small>Fields marked * are required.</small></div>
        <div className="field-grid">
          <label>Business name *<input name="businessName" required maxLength={180} placeholder="Your business"/></label>
          <label>Your name *<input name="contactName" required maxLength={180} placeholder="Contact person"/></label>
          <label>Email address *<input type="email" name="email" required maxLength={254} placeholder="you@example.com"/></label>
          <label>WhatsApp or phone<input name="phone" maxLength={40} placeholder="+263 …"/></label>
          <label>Type of business<input name="businessType" maxLength={180} placeholder="Retail, professional services …"/></label>
        </div>
        <fieldset className="service-fieldset"><legend>What do you need help with? * <small>Select all that apply.</small></legend><div className="service-checks">{SERVICE_OPTIONS.map((service)=><label key={service}><input type="checkbox" checked={services.includes(service)} onChange={()=>toggle(service)}/><span>{service}</span></label>)}</div></fieldset>
        <label className="wide-label">What is the problem or task? *<textarea name="problem" required minLength={12} maxLength={4000} rows={4} placeholder="What repeats, stalls or takes more time than it should?"/></label>
        <label className="wide-label">What would a better outcome look like? *<textarea name="outcome" required minLength={8} maxLength={2500} rows={3} placeholder="What would you like to be easier?"/></label>
        <label className="wide-label">Budget range<select name="budget" defaultValue=""><option value="">Prefer not to say</option><option>Under $100</option><option>$100–$300</option><option>$300–$1,000</option><option>Over $1,000</option><option>Not sure yet</option></select></label>
        <label className="consent-check"><input type="checkbox" required/><span>I agree that Bugdata may use these details to respond to my enquiry. See <Link href="/privacy">privacy information</Link>.</span></label>
        {err && <div role="alert" className="form-error">{err}</div>}
        {success && <div role="status" className="form-success"><CheckCircle2/> Enquiry received. Thank you — Bugdata can now review your request.</div>}
        <button className="button button-dark form-submit" disabled={busy}>{busy ? "Sending…" : "Send enquiry"} <Send size={16}/></button>
        <small className="form-footnote">Your enquiry is stored in Bugdata's enquiry system for follow-up.</small>
      </form>
    </div>
  </>;
}
