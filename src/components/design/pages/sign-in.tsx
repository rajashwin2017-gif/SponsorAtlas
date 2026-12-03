"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useDC } from "@/components/design/dc-runtime";
import { SignInLogic } from "@/components/design/logic/SignIn";
import { SignInView } from "@/components/design/views/SignIn";

const AUTH_ERRORS: Record<string, string> = {
  AccessDenied: "Access was denied. Your account might be suspended or restricted.",
  Verification: "The verification link has expired or is invalid.",
  OAuthSignin: "Could not start Google sign-in. Please try again.",
  OAuthCallback: "Could not complete Google sign-in. Please try again.",
  OAuthAccountNotLinked: "This email is already registered with a password. Sign in with your email and password.",
  EmailNotVerified: "Please verify your email address before signing in.",
};

export function SignInPage({ mode }: { mode: "reg" | "sign" }) {
  const router = useRouter();
  const params = useSearchParams();
  const raw = params.get("callbackUrl") ?? "/dashboard";
  const callbackUrl = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/dashboard";

  const base = useDC(SignInLogic, { mode });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [unverified, setUnverified] = useState(false);
  const [resendLabel, setResendLabel] = useState("Resend the verification email");

  // Start on the tab that matches the URL.
  useEffect(() => {
    if (mode === "sign") base.toSign();
    else base.toReg();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  useEffect(() => {
    const e = params.get("error");
    if (e) setError(AUTH_ERRORS[e] ?? "Something went wrong signing you in. Please try again.");
    const verify = params.get("verify");
    if (verify === "success") setNotice("Email verified. You can now sign in.");
    if (verify === "expired") setError("That verification link has expired. Sign in to get a new one.");
    if (verify === "invalid") setError("That verification link is invalid.");
    if (params.get("reset") === "success") setNotice("Password updated. Sign in with your new password.");
  }, [params]);

  async function submit() {
    if (busy) return;
    setError(null);
    setNotice(null);
    setUnverified(false);
    if (!email || !password) {
      setError("Enter your email address and a password.");
      return;
    }
    setBusy(true);
    if (base.reg) {
      if (password.length < 6) {
        setBusy(false);
        setError("Your password must be at least 6 characters.");
        return;
      }
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      setBusy(false);
      if (!res.ok) {
        setError(data.error ?? "We couldn't create your account. Please try again.");
        return;
      }
      setPassword("");
      setNotice(`Account created. We've sent a link to ${email} – open it to verify your email, then sign in.`);
      base.toSign();
      return;
    }
    const result = await signIn("credentials", { redirect: false, email, password });
    setBusy(false);
    if (result?.error === "EmailNotVerified") {
      setUnverified(true);
      setError("Please verify your email before signing in.");
    } else if (result?.error) {
      setError("That email and password don't match. Please try again.");
    } else {
      router.push(callbackUrl);
      router.refresh();
    }
  }

  return (
    <SignInView
      v={{
        ...base,
        toReg: () => { setError(null); base.toReg(); },
        toSign: () => { setError(null); base.toSign(); },
        email,
        password,
        onEmail: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
        onPassword: (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value),
        onKey: (e: React.KeyboardEvent) => e.key === "Enter" && submit(),
        submit,
        busy,
        cta: busy ? "Please wait…" : base.cta,
        google: () => { setBusy(true); signIn("google", { callbackUrl }); },
        error,
        notice,
        canResend: unverified,
        resendLabel,
        resend: async () => {
          setResendLabel("Sending…");
          await fetch("/api/auth/resend-verification", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          }).catch(() => null);
          setResendLabel("Sent – check your inbox");
        },
      }}
    />
  );
}
