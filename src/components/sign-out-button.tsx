"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Clears the httpOnly session cookie set by /api/auth/session. */
export function SignOutButton() {
  const router = useRouter();
  const [working, setWorking] = useState(false);

  async function signOut() {
    setWorking(true);
    try {
      await fetch("/api/auth/session", { method: "DELETE" });
      router.refresh();
    } finally {
      setWorking(false);
    }
  }

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={working}
      className="btn btn-quiet px-4 py-2"
    >
      {working ? "Signing out…" : "Sign out"}
    </button>
  );
}
