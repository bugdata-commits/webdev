import { useState } from "react";
import { UserPlus, Mail, Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, AuthLink, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { safeReturnTo } from "@/lib/authReturnTo";

export function RegisterPage() {
  const returnTo = safeReturnTo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (password.length < 8) return setError("Use a password with at least 8 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setBusy(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { emailRedirectTo: `${window.location.origin}/login?returnTo=${encodeURIComponent(returnTo)}` },
    });
    setBusy(false);
    if (signUpError) return setError(signUpError.message);
    if (data.session) window.location.assign(returnTo);
    else setSent(true);
  }

  return (
    <AuthLayout icon={UserPlus} title={sent ? "Check your email" : "Create an account"} subtitle={sent ? `We sent a confirmation link to ${email}.` : "Set up your BugData account"}>
      {sent ? <p className="text-center text-sm text-muted-foreground">Confirm your email address, then return here to sign in.</p> : <>
        <AuthError>{error}</AuthError>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2"><Label htmlFor="register-email">Email</Label><div className="relative"><Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input id="register-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 pl-10" required /></div></div>
          <div className="space-y-2"><Label htmlFor="register-password">Password</Label><div className="relative"><Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input id="register-password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 pl-10" required /></div></div>
          <div className="space-y-2"><Label htmlFor="register-confirm">Confirm password</Label><Input id="register-confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="h-12" required /></div>
          <SubmitButton busy={busy} busyLabel="Creating account...">Create account</SubmitButton>
        </form>
      </>}
      <p className="mt-6 text-center text-sm text-muted-foreground"><AuthLink to="/login" returnTo={returnTo}>Back to sign in</AuthLink></p>
    </AuthLayout>
  );
}
