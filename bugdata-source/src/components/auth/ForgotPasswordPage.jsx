import { useState } from "react";
import { ArrowLeft, Mail } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthLink, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { safeReturnTo } from "@/lib/authReturnTo";

export function ForgotPasswordPage() {
  const returnTo = safeReturnTo();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError("");
    const { error: requestError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
    setBusy(false);
    if (requestError) setError(requestError.message); else setSent(true);
  }
  return <AuthLayout icon={Mail} title="Reset password" subtitle="We'll send you a link to reset it">
    {sent ? <p className="text-center text-sm text-foreground">If an account exists with that email, you'll receive a password reset link shortly.</p> : <form onSubmit={submit} className="space-y-4">
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <div className="space-y-2"><Label htmlFor="forgot-email">Email address</Label><Input id="forgot-email" type="email" autoComplete="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} className="h-12" required /></div>
      <SubmitButton busy={busy} busyLabel="Sending...">Send reset link</SubmitButton>
    </form>}
    <p className="mt-6 text-center text-sm text-muted-foreground"><AuthLink to="/login" returnTo={returnTo}><ArrowLeft className="mr-1 inline h-3 w-3" />Back to log in</AuthLink></p>
  </AuthLayout>;
}
