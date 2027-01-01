"use client";

import { useEffect } from "react";
import Link from "next/link";

/**
 * Route-level error boundary. A failed server render shows this instead of a
 * blank page, and the error is surfaced (not swallowed) in the server logs.
 */
export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] route error:", error.message, error.digest ?? "");
  }, [error]);

  return (
    <main className="grid min-h-[70vh] place-items-center px-6 py-32">
      <div className="text-center">
        <p className="text-xs tracking-[0.25em] text-[#a855f7] uppercase">Something broke</p>
        <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">
          This page could not <span className="text-[#a855f7]">load.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/50">
          The error was logged. Try again — if it keeps happening, the site&apos;s content store may
          be unreachable.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-5 py-3 text-sm font-semibold text-white"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-white/60 transition-colors hover:text-white"
          >
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
