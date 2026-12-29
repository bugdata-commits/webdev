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
        const verified = data.totp?.find((item) => item.status === "verified");
        if (verified) {
          setFactor(verified);
          const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId: verified.id });
          if (challengeError) setError(challengeError.message);
          else setEnrollment({ challengeId: challenge.id, factorId: verified.id, qr: null, secret: null, existing: true });
        }
      }
      setLoading(false);
    })();
    return () => { active = false; };
  }, []);

  async function beginSetup() {
    setBusy(true); setError("");
    const { data, error: enrollError } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: "BugData authenticator" });
    setBusy(false);
    if (enrollError) return setError(enrollError.message);
    setEnrollment({ factorId: data.id, challengeId: null, qr: data.totp.qr_code, secret: data.totp.secret, existing: false });
  }

  async function verify(event) {
    event.preventDefault();
    if (!enrollment || code.trim().length !== 6) return setError("Enter the six-digit code from your authenticator app.");
    setBusy(true); setError("");
    let challengeId = enrollment.challengeId;
    if (!challengeId) {
      const { data, error: challengeError } = await supabase.auth.mfa.challenge({ factorId: enrollment.factorId });
      if (challengeError) { setBusy(false); return setError(challengeError.message); }
      challengeId = data.id;
    }
    const { error: verifyError } = await supabase.auth.mfa.verify({
      factorId: enrollment.factorId, challengeId, code: code.trim(),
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
  if (done) return <AuthLayout icon={ShieldCheck} title="Two-step verification enabled" subtitle="Your authenticator is now linked to your BugData account"><Link to="/" className="block text-center text-sm text-primary hover:underline">Continue</Link></AuthLayout>;

  return <AuthLayout icon={ShieldCheck} title="Two-step verification" subtitle="Secure your BugData account with an authenticator app">
    <AuthError>{error}</AuthError>
    {enrollment?.qr && <div className="space-y-3 text-center">
      <img src={enrollment.qr} alt="Authenticator setup QR code" className="mx-auto h-44 w-44 rounded bg-white p-2" />
      <p className="text-xs text-muted-foreground">Scan with your authenticator app, or enter this setup key manually.</p>
      <code className="block break-all rounded border p-3 text-xs">{enrollment.secret}</code>
    </div>}
    {enrollment ? <form onSubmit={verify} className="mt-4 space-y-3">
      <Label htmlFor="mfa-code">Six-digit authenticator code</Label>
      <Input id="mfa-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))} required />
      <SubmitButton busy={busy} busyLabel="Verifying…">Verify code</SubmitButton>
    </form> : factor ? <div className="space-y-3">
      <p className="text-sm text-muted-foreground">An authenticator is already linked. Enter its current code to continue.</p>
      <button type="button" disabled={busy} onClick={removeFactor} className="text-xs text-destructive underline">Remove authenticator</button>
    </div> : <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Use an authenticator app to generate a fresh sign-in code when you access your account.</p>
      <SubmitButton busy={busy} busyLabel="Starting setup…"><Smartphone className="mr-2 inline h-4 w-4" />Set up authenticator</SubmitButton>
      <button type="button" onClick={beginSetup} disabled={busy} className="w-full text-sm text-primary underline">Begin setup</button>
    </div>}
    <p className="mt-5 text-center text-sm"><Link to="/" className="text-muted-foreground hover:text-foreground">Return to BugData</Link></p>
  </AuthLayout>;
}
