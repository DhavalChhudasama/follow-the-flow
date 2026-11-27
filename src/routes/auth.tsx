import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/hooks/use-auth";
import { sendEmailOtp, verifyEmailOtp } from "@/lib/api/otp.functions";
import { toast } from "sonner";

import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/auth")({
  head: () => pageHead("Sign In or Create an Account | Antigravity", "Create an Antigravity account or sign in to manage your career profile and documents."),
  component: AuthPage,
});

type Mode = "signup" | "signin";
type Step = "form" | "otp";

function AuthPage() {
  const { session, loading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signup");
  const [step, setStep] = useState<Step>("form");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  const [otpCode, setOtpCode] = useState("");

  useEffect(() => {
    if (!loading && session) navigate({ to: "/" });
  }, [loading, session, navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setBusy(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      await sendEmailOtp({ data: { email, fullName: name, password } });
      toast.success("We sent a 6-digit code to your email.");
      setStep("otp");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't send code");
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length !== 6) return;
    setBusy(true);
    try {
      const { tokenHash } = await verifyEmailOtp({ data: { email, code: otpCode } });
      const { error } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type: "magiclink",
      });
      if (error) throw error;
      toast.success("Email verified. Welcome aboard!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Invalid or expired code");
    } finally {
      setBusy(false);
    }
  };

  const handleResendOtp = async () => {
    setBusy(true);
    try {
      await sendEmailOtp({ data: { email, fullName: name || undefined, password: password || undefined } });
      toast.success("New code sent.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't resend code");
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      toast.error("Google sign-in failed");
      setBusy(false);
    }
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    setStep("form");
    setOtpCode("");
  };

  return (
    <div className="ag-splash-bg flex min-h-screen flex-col items-center justify-center px-6 py-10">
      <div className="ag-orb mb-8" />
      <h1 className="font-serif text-3xl text-purple-dark">Antigravity</h1>
      <p className="mb-8 mt-2 text-center text-sm text-purple-light">
        Your career, without the weight.
      </p>

      <div className="w-full max-w-sm rounded-3xl bg-white/85 p-6 shadow-medium backdrop-blur">
        {step === "form" && (
          <>
            <div className="mb-5 grid grid-cols-2 gap-1 rounded-pill bg-purple-pale p-1">
              {(
                [
                  ["signup", "Sign up"],
                  ["signin", "Sign in"],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => switchMode(m)}
                  className={`rounded-pill px-3 py-2 text-xs font-semibold transition ${
                    mode === m ? "bg-white text-purple-dark shadow-soft" : "text-purple-light"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {mode === "signup" ? (
              <form onSubmit={handleSendOtp} className="space-y-3">
                <div>
                  <Label className="text-xs font-semibold uppercase tracking-wider text-purple-light">
                    Full name
                  </Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="mt-1 rounded-md bg-white"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs font-semibold uppercase tracking-wider text-purple-light">
                    Email
                  </Label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 rounded-md bg-white"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs font-semibold uppercase tracking-wider text-purple-light">
                    Password
                  </Label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    minLength={6}
                    className="mt-1 rounded-md bg-white"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs font-semibold uppercase tracking-wider text-purple-light">
                    Confirm password
                  </Label>
                  <Input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    minLength={6}
                    className="mt-1 rounded-md bg-white"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={busy}
                  className="h-12 w-full rounded-md bg-purple-dark text-base font-semibold hover:bg-purple-mid"
                >
                  {busy ? "Sending…" : "Send verification code"}
                </Button>
                <p className="text-center text-xs text-text-muted">
                  We'll email you a 6-digit code to verify your address.
                </p>
              </form>
            ) : (
              <form onSubmit={handleSignIn} className="space-y-3">
                <div>
                  <Label className="text-xs font-semibold uppercase tracking-wider text-purple-light">
                    Email
                  </Label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 rounded-md bg-white"
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs font-semibold uppercase tracking-wider text-purple-light">
                    Password
                  </Label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    className="mt-1 rounded-md bg-white"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={busy}
                  className="h-12 w-full rounded-md bg-purple-dark text-base font-semibold hover:bg-purple-mid"
                >
                  Sign in
                </Button>
              </form>
            )}

            <div className="my-4 flex items-center gap-3 text-xs text-text-muted">
              <div className="h-px flex-1 bg-border" />
              or
              <div className="h-px flex-1 bg-border" />
            </div>

            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={handleGoogle}
              className="h-12 w-full rounded-md border-border bg-white text-sm font-semibold text-foreground hover:bg-purple-pale"
            >
              <GoogleIcon className="mr-2 h-4 w-4" />
              Continue with Google
            </Button>
          </>
        )}

        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="text-center">
              <p className="text-sm text-text-secondary">
                Enter the 6-digit code sent to
              </p>
              <p className="text-sm font-semibold text-purple-dark">{email}</p>
            </div>
            <div className="flex justify-center">
              <InputOTP maxLength={6} value={otpCode} onChange={setOtpCode}>
                <InputOTPGroup>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <InputOTPSlot key={i} index={i} />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>
            <Button
              type="submit"
              disabled={busy || otpCode.length !== 6}
              className="h-12 w-full rounded-md bg-purple-dark text-base font-semibold hover:bg-purple-mid"
            >
              {busy ? "Verifying…" : "Verify & continue"}
            </Button>
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => {
                  setStep("form");
                  setOtpCode("");
                }}
                className="text-purple-mid underline"
              >
                Change email
              </button>
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={busy}
                className="text-purple-mid underline disabled:opacity-50"
              >
                Resend code
              </button>
            </div>
          </form>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-text-secondary">
        By continuing you agree to our{" "}
        <Link to="/" className="text-purple-mid underline">
          Terms
        </Link>{" "}
        and{" "}
        <Link to="/" className="text-purple-mid underline">
          Privacy
        </Link>
        .
      </p>
    </div>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.44c-.28 1.48-1.12 2.73-2.39 3.58v2.97h3.86c2.26-2.08 3.58-5.15 3.58-8.79z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.93l-3.86-2.97c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.29v3.11C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.6H1.29A11.97 11.97 0 0 0 0 12c0 1.94.47 3.77 1.29 5.4l3.98-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.6l3.98 3.11C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}
