"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { getClientAuth, isClientAuthConfigured } from "@/lib/firebase-client";

type State = "idle" | "working" | "sent";

function messageFor(error: unknown): string {
  const code = (error as { code?: string })?.code ?? "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "That email and password don't match an account.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a few minutes and try again.";
    case "auth/popup-closed-by-user":
      return "Sign-in window was closed before it finished.";
    case "auth/unauthorized-domain":
      return "This domain is not authorised in Firebase Authentication.";
    default:
      return (
        (error as { message?: string })?.message ??
        "Sign-in failed. Try again, or check the Firebase config."
      );
  }
}

export function StudioLogin() {
  const router = useRouter();
  const configured = isClientAuthConfigured();
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /** Swap the Firebase ID token for the httpOnly session cookie. */
  async function exchange(idToken: string) {
    const response = await fetch("/api/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
    });
    const data = (await response.json()) as { error?: string };
    if (!response.ok) throw new Error(data.error ?? "Session exchange failed.");
    router.refresh();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("working");
    setError(null);
    try {
      const credential = await signInWithEmailAndPassword(
        getClientAuth(),
        email.trim(),
        password,
      );
      await exchange(await credential.user.getIdToken());
    } catch (caught) {
      setError(messageFor(caught));
      setState("idle");
    }
  }

  async function handleGoogle() {
    setState("working");
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      const credential = await signInWithPopup(getClientAuth(), provider);
      await exchange(await credential.user.getIdToken());
    } catch (caught) {
      setError(messageFor(caught));
      setState("idle");
    }
  }

  async function handleReset() {
    if (!email.trim()) {
      setError("Enter the email address first, then ask for a reset link.");
      return;
    }
    setError(null);
    try {
      await sendPasswordResetEmail(getClientAuth(), email.trim());
      setState("sent");
    } catch (caught) {
      setError(messageFor(caught));
    }
  }

  if (!configured) {
    return (
      <div className="border border-line bg-[#fffdf9] p-6">
        <p className="eyebrow">Not configured</p>
        <h2 className="mt-2 font-display text-xl">Studio sign-in is offline.</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Set <code className="text-ink">NEXT_PUBLIC_FIREBASE_API_KEY</code> and{" "}
          <code className="text-ink">NEXT_PUBLIC_FIREBASE_PROJECT_ID</code> (plus
          the admin service account key) and restart the dev server. Until then
          the site runs from the local catalog and orders are logged to the
          console.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-line bg-[#fffdf9] p-6 md:p-8">
      <p className="eyebrow">Studio access</p>
      <h2 className="mt-2 font-display text-2xl">Sign in</h2>
      <p className="mt-2 text-sm text-ink-soft">
        Orders, inquiries, and catalog status. Allowlisted accounts only.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label className="field-label" htmlFor="studio-email">
            Email
          </label>
          <input
            id="studio-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="field"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="studio-password">
            Password
          </label>
          <input
            id="studio-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="field"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={state === "working"}
        className="btn btn-primary mt-6 w-full"
      >
        {state === "working" ? "Signing in…" : "Sign in"}
      </button>

      <button
        type="button"
        onClick={handleGoogle}
        disabled={state === "working"}
        className="btn btn-quiet mt-3 w-full"
      >
        Continue with Google
      </button>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleReset}
          className="link-quiet text-xs text-graphite hover:text-ink"
        >
          Forgot password
        </button>
        {state === "sent" ? (
          <span className="text-xs text-glass">Reset link sent.</span>
        ) : null}
      </div>

      <p aria-live="polite" className="mt-4 min-h-4 text-sm text-mahogany">
        {error}
      </p>
    </form>
  );
}
