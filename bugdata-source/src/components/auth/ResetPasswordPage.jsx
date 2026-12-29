import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  async function submit(event) {
    event.preventDefault(); setError("");
    if (password.length < 8) return setError("Use a password with at least 8 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setBusy(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (updateError) setError(updateError.message); else setDone(true);
  }
  if (done) return <AuthLayout icon={Lock} title="Password updated" subtitle="You can now sign in with your new password"><Link to="/login" className="block text-center text-sm font-medium text-primary hover:underline">Continue to sign in</Link></AuthLayout>;
  return <AuthLayout icon={AlertTriangle} title="Choose a new password" subtitle="Enter your new password below">
    <AuthError>{error}</AuthError>
    <form onSubmit={submit} className="space-y-4">
      <div className="space-y-2"><Label htmlFor="reset-password">New password</Label><Input id="reset-password" type="password" autoComplete="new-password" autoFocus value={password} onChange={(e) => setPassword(e.target.value)} className="h-12" required /></div>
      <div className="space-y-2"><Label htmlFor="reset-confirm">Confirm password</Label><Input id="reset-confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="h-12" required /></div>
      <SubmitButton busy={busy} busyLabel="Updating...">Update password</SubmitButton>
    </form>
  </AuthLayout>;
}
