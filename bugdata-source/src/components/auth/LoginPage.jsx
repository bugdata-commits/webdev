import { useEffect, useState } from "react";
import { Lock, LogIn, Mail } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, AuthLink, SubmitButton } from "@/components/auth/parts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { safeReturnTo } from "@/lib/authReturnTo";

const PROVIDERS = [
  { id: "google", label: "Google" },
  { id: "azure", label: "Microsoft" },
  { id: "facebook", label: "Facebook" },
  { id: "apple", label: "Apple" },
];

export function LoginPage() {
  const returnTo = safeReturnTo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [codeMode, setCodeMode] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function finishSignIn() {
    const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assurance?.nextLevel === "aal2" && assurance?.currentLevel !== "aal2") {
      window.location.assign(`/mfa?returnTo=${encodeURIComponent(returnTo)}`);
      return;
    }
    window.location.assign(returnTo);
  }

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active || sessionError || !data.session) return;
      finishSignIn();
    });
    return () => { active = false; };
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (authError) {
      setError(authError.message || "Unable to sign in. Check your details and try again.");
      setBusy(false);
      return;
    }
    await finishSignIn();
  }

  async function sendCode() {
    if (!email.trim()) return setError("Enter your email address first.");
    setError("");
    setBusy(true);
    const { error: otpError } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { shouldCreateUser: false },
    });
    setBusy(false);
    if (otpError) setError(otpError.message);
    else setCodeSent(true);
  }

  async function verifyCode(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email: email.trim(), token: otp.trim(), type: "email",
    });
    if (verifyError) {
      setError(verifyError.message);
      setBusy(false);
      return;
    }
    await finishSignIn();
  }

  async function startOAuth(provider) {
    setError("");
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/login?returnTo=${encodeURIComponent(returnTo)}`,
        ...(provider === "azure" ? { scopes: "email" } : {}),
      },
    });
    if (oauthError) setError(oauthError.message);
  }

  return (
    <AuthLayout icon={LogIn} title="Welcome back" subtitle="Log in to your BugData account">
      <AuthError>{error}</AuthError>
      {codeMode ? (
        <form onSubmit={codeSent ? verifyCode : (event) => { event.preventDefault(); sendCode(); }} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="login-code-email">Email</Label>
            <Input id="login-code-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12" required />
          </div>
          {codeSent && <div className="space-y-2">
            <Label htmlFor="login-email-code">Six-digit email code</Label>
            <Input id="login-email-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value.replace(/\\D/g, ""))} className="h-12" required />
          </div>}
          <SubmitButton busy={busy} busyLabel={codeSent ? "Verifying..." : "Sending code..."}>{codeSent ? "Verify code" : "Email me a sign-in code"}</SubmitButton>
          {codeSent && <button type="button" onClick={sendCode} disabled={busy} className="w-full text-sm text-primary underline">Send a new code</button>}
        </form>
      ) : (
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
      )}
      <button type="button" onClick={() => { setCodeMode((value) => !value); setCodeSent(false); setOtp(""); setError(""); }} className="mt-4 w-full text-sm text-primary underline">
        {codeMode ? "Use password instead" : "Sign in with an email code"}
      </button>
      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or continue with<span className="h-px flex-1 bg-border" /></div>
      <div className="grid grid-cols-2 gap-2">
        {PROVIDERS.map((provider) => <Button key={provider.id} type="button" variant="outline" className="h-11" onClick={() => startOAuth(provider.id)}>{provider.label}</Button>)}
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">New to BugData? <AuthLink to="/register" returnTo={returnTo}>Create an account</AuthLink></p>
    </AuthLayout>
  );
}
