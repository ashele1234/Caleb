"use client";

import { useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
  className,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mono-label !text-[9.5px]">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-[13px] outline-none transition-colors focus:border-accent"
      />
      {hint && <span className="mt-1 block text-[10.5px] text-muted/70">{hint}</span>}
    </label>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 4,
  placeholder,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mono-label !text-[9.5px]">{label}</span>
      <textarea
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full resize-y rounded-lg border border-line bg-bg px-3 py-2.5 text-[13px] leading-relaxed outline-none transition-colors focus:border-accent"
      />
      {hint && <span className="mt-1 block text-[10.5px] text-muted/70">{hint}</span>}
    </label>
  );
}

export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border px-3 py-1.5 text-[11.5px] transition-colors",
        checked ? "border-mint/50 bg-mint/10 text-fg" : "border-line text-muted",
      )}
    >
      <span
        className={cn(
          "relative h-3.5 w-6 rounded-full transition-colors",
          checked ? "bg-mint" : "bg-fg/20",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-2.5 rounded-full bg-bg transition-transform",
            checked ? "translate-x-3" : "translate-x-0.5",
          )}
        />
      </span>
      {label}
    </button>
  );
}

export function ImageUploader({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const upload = async (file: File) => {
    setBusy(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/admin", { method: "PUT", body });
      const payload = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !payload.url) throw new Error(payload.error || "Upload failed.");
      onChange(payload.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <span className="mono-label !text-[9.5px]">Image</span>
      <div className="mt-1.5 flex items-center gap-3">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-line bg-bg">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Project" className="size-full object-cover" />
          ) : (
            <span className="grid size-full place-items-center text-muted">
              <ImagePlus className="size-4" />
            </span>
          )}
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-[11.5px] text-muted transition-colors hover:text-fg">
          {busy ? <Loader2 className="size-3.5 animate-spin" /> : <ImagePlus className="size-3.5" />}
          {busy ? "Uploading…" : "Upload image"}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void upload(file);
            }}
          />
        </label>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="/images/…"
          className="w-full rounded-lg border border-line bg-bg px-3 py-2 font-mono text-[11px] outline-none focus:border-accent"
        />
      </div>
      {error && <p className="mt-1.5 text-[11px] text-red-400">{error}</p>}
    </div>
  );
}

export function PanelHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
      <div>
        <h2 className="text-[16px] font-semibold tracking-tight">{title}</h2>
        {subtitle && <p className="mt-1 text-[12px] text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function SaveBar({
  saving,
  saved,
  error,
  onSave,
  label = "Save changes",
  onCancel,
}: {
  saving: boolean;
  saved: boolean;
  error: string;
  onSave: () => void;
  label?: string;
  onCancel?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
      <button
        type="button"
        onClick={onSave}
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2.5 text-[12.5px] font-medium text-bg disabled:opacity-60"
      >
        {saving && <Loader2 className="size-3.5 animate-spin" />}
        {saving ? "Saving…" : label}
      </button>
      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-line px-4 py-2.5 text-[12.5px] text-muted hover:text-fg"
        >
          Cancel
        </button>
      )}
      {saved && !saving && <span className="text-[11.5px] text-mint">Saved</span>}
      {error && <span className="text-[11.5px] text-red-400">{error}</span>}
    </div>
  );
}
