"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Lock } from "lucide-react";

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(payload.error || "Could not sign in.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
      setBusy(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center px-5">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl border border-line bg-surface/40 p-7 backdrop-blur-md"
      >
        <span className="grid size-10 place-items-center rounded-xl border border-line">
          <Lock className="size-4 text-accent" />
        </span>
        <h1 className="mt-5 text-[18px] font-semibold tracking-tight">Admin access</h1>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
          Enter the dashboard password to manage projects, insights and messages.
        </p>

        <label className="mt-6 block">
          <span className="mono-label !text-[9.5px]">Password</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            autoFocus
            className="mt-1.5 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-[13px] outline-none focus:border-accent"
          />
        </label>

        {error && <p className="mt-3 text-[11.5px] text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={busy || password.length === 0}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg px-4 py-3 text-[13px] font-medium text-bg disabled:opacity-50"
        >
          {busy ? <Loader2 className="size-4 animate-spin" /> : null}
          {busy ? "Signing in…" : "Enter dashboard"}
          {!busy && <ArrowRight className="size-3.5" />}
        </button>

        <p className="mt-4 text-[10.5px] leading-relaxed text-muted/70">
          The password is read from the server environment (ADMIN_PASSWORD) and is never shipped to
          the browser.
        </p>
      </form>
    </main>
  );
}
