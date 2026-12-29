import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShieldCheck, Smartphone } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { safeReturnTo } from "@/lib/authReturnTo";

export function MfaPage() {
  const returnTo = safeReturnTo();
  const [factor, setFactor] = useState(null);
  const [method, setMethod] = useState("totp");
  const [phone, setPhone] = useState("");
  const [enrollment, setEnrollment] = useState(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error: listError } = await supabase.auth.mfa.listFactors();
      if (!active) return;
      if (listError) setError(listError.message);
      else {
        const verified = [...(data.totp || []), ...(data.phone || [])].find((item) => item.status === "verified");
        if (verified) {
          setFactor(verified);
          const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId: verified.id });
          if (challengeError) setError(challengeError.message);
          else setEnrollment({ challengeId: challenge.id, factorId: verified.id, qr: null, secret: null, existing: true, method: verified.factor_type });
        }
      }
      setLoading(false);
    })();
    return () => { active = false; };
  }, []);

  async function beginSetup(event) {
    event.preventDefault();
    setBusy(true); setError("");
    const options = method === "totp"
      ? { factorType: "totp", friendlyName: "BugData authenticator" }
      : { factorType: "phone", phone: phone.trim() };
    if (method === "phone" && !/^\\+[1-9]\\d{7,14}$/.test(phone.trim())) {
      setBusy(false);
      return setError("Enter a phone number in international format, for example +263771234567.");
    }
    const { data, error: enrollError } = await supabase.auth.mfa.enroll(options);
    if (enrollError) { setBusy(false); return setError(enrollError.message); }
    const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId: data.id });
    setBusy(false);
    if (challengeError) return setError(challengeError.message);
    setEnrollment({
      factorId: data.id, challengeId: challenge.id,
      qr: data.totp?.qr_code || null, secret: data.totp?.secret || null,
      existing: false, method,
    });
  }

  async function verify(event) {
    event.preventDefault();
    if (!enrollment || code.trim().length !== 6) return setError("Enter the six-digit verification code.");
    setBusy(true); setError("");
    const { error: verifyError } = await supabase.auth.mfa.verify({
      factorId: enrollment.factorId, challengeId: enrollment.challengeId, code: code.trim(),
    });
    setBusy(false);
    if (verifyError) return setError(verifyError.message);
    if (!enrollment.existing) setDone(true);
    else window.location.assign(returnTo);
  }

  async function removeFactor() {
    if (!factor) return;
    setBusy(true);
    const { error: removeError } = await supabase.auth.mfa.unenroll({ factorId: factor.id });
    setBusy(false);
    if (removeError) setError(removeError.message);
    else { setFactor(null); setEnrollment(null); }
  }

  if (loading) return <AuthLayout icon={ShieldCheck} title="Two-step verification" subtitle="Checking your account security"><p className="text-center text-sm text-muted-foreground">Loading security settings…</p></AuthLayout>;
  if (done) return <AuthLayout icon={ShieldCheck} title="Two-step verification enabled" subtitle="Your verification method is now linked to your BugData account"><Link to="/" className="block text-center text-sm text-primary hover:underline">Continue</Link></AuthLayout>;

  return <AuthLayout icon={ShieldCheck} title="Two-step verification" subtitle="Secure your BugData account with an extra verification step">
    <AuthError>{error}</AuthError>
    {enrollment?.qr && <div className="mb-4 space-y-3 text-center">
      <img src={enrollment.qr} alt="Authenticator setup QR code" className="mx-auto h-44 w-44 rounded bg-white p-2" />
      <p className="text-xs text-muted-foreground">Scan with your authenticator app, or enter this setup key manually.</p>
      <code className="block break-all rounded border p-3 text-xs">{enrollment.secret}</code>
    </div>}
    {enrollment ? <form onSubmit={verify} className="mt-4 space-y-3">
      <Label htmlFor="mfa-code">{enrollment.method === "phone" ? "SMS verification code" : "Six-digit authenticator code"}</Label>
      <Input id="mfa-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\\D/g, ""))} required />
      <SubmitButton busy={busy} busyLabel="Verifying…">Verify code</SubmitButton>
      {factor && <button type="button" disabled={busy} onClick={removeFactor} className="w-full text-xs text-destructive underline">Remove verification method</button>}
    </form> : factor ? <div className="space-y-3">
      <p className="text-sm text-muted-foreground">A verification method is already linked. Complete its challenge to continue.</p>
      <button type="button" disabled={busy} onClick={removeFactor} className="text-xs text-destructive underline">Remove verification method</button>
    </div> : <form onSubmit={beginSetup} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="mfa-method">Verification method</Label>
        <select id="mfa-method" value={method} onChange={(event) => setMethod(event.target.value)} className="h-12 w-full rounded-md border border-input bg-background px-3 text-sm">
          <option value="totp">Authenticator app</option>
          <option value="phone">SMS text message</option>
        </select>
      </div>
      {method === "phone" && <div className="space-y-2">
        <Label htmlFor="mfa-phone">Phone number</Label>
        <Input id="mfa-phone" type="tel" autoComplete="tel" placeholder="+263771234567" value={phone} onChange={(event) => setPhone(event.target.value)} required />
      </div>}
      <SubmitButton busy={busy} busyLabel="Starting setup…"><Smartphone className="mr-2 inline h-4 w-4" />Set up verification</SubmitButton>
    </form>}
    <p className="mt-5 text-center text-sm"><Link to="/" className="text-muted-foreground hover:text-foreground">Return to BugData</Link></p>
  </AuthLayout>;
}
