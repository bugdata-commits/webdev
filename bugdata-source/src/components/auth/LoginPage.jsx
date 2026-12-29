import { useState } from "react";
import { Lock, LogIn, Mail } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, AuthLink, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { safeReturnTo } from "@/lib/authReturnTo";

export function LoginPage() {
  const returnTo = safeReturnTo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (authError) {
      setError(authError.message || "Unable to sign in. Check your details and try again.");
      setBusy(false);
      return;
    }
    const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assurance?.nextLevel === "aal2" && assurance?.currentLevel !== "aal2") {
      window.location.assign(`/mfa?returnTo=${encodeURIComponent(returnTo)}`);
      return;
    }
    if (data.user) window.location.assign(returnTo);
    else { setError("Sign-in could not be completed."); setBusy(false); }
  }

  async function google() {
    setError("");
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/login?returnTo=${encodeURIComponent(returnTo)}` },
    });
    if (oauthError) setError(oauthError.message);
  }

  return (
    <AuthLayout icon={LogIn} title="Welcome back" subtitle="Log in to your BugData account">
      <AuthError>{error}</AuthError>
      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="login-email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="login-email" type="email" autoComplete="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 pl-10" required />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Password</Label>
            <AuthLink to="/forgot-password" returnTo={returnTo} className="text-xs text-primary hover:underline">Forgot password?</AuthLink>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="login-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 pl-10" required />
          </div>
        </div>
        <SubmitButton busy={busy} busyLabel="Signing in...">Sign in</SubmitButton>
      </form>
      <button type="button" onClick={google} className="mt-3 w-full rounded-md border border-border py-3 text-sm">Continue with Google</button>
      <p className="mt-6 text-center text-sm text-muted-foreground">New to BugData? <AuthLink to="/register" returnTo={returnTo}>Create an account</AuthLink></p>
    </AuthLayout>
  );
}
