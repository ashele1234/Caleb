"use client";

import { Download, Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-[13px] font-medium text-bg transition-transform hover:-translate-y-0.5"
    >
      <Download className="size-4" />
      Download / print CV
      <Printer className="size-3.5 opacity-60" />
    </button>
  );
}
