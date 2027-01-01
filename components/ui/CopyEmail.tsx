"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 font-mono text-[11px] text-muted transition-colors hover:border-line-strong hover:text-fg"
      aria-label={`Copy email address ${email}`}
    >
      {copied ? <Check className="size-3.5 text-mint" /> : <Copy className="size-3.5" />}
      {copied ? "Copied to clipboard" : email}
    </button>
  );
}
