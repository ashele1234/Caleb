"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";

type FieldName = "name" | "email" | "subject" | "message";

const FIELDS: { name: FieldName; label: string; type: string; placeholder: string }[] = [
  { name: "name", label: "Your name", type: "text", placeholder: "Ada Lovelace" },
  { name: "email", label: "Email", type: "email", placeholder: "you@company.com" },
  { name: "subject", label: "Subject", type: "text", placeholder: "A new product site" },
];

export function ContactForm() {
  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const update = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<FieldName, string>> = {};
    if (values.name.trim().length < 2) next.name = "Please share your name.";
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(values.email.trim()))
      next.email = "That email does not look right.";
    if (values.subject.trim().length < 3) next.subject = "A short subject helps.";
    if (values.message.trim().length < 15) next.message = "At least a sentence, please.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    setServerError("");
    if (!validate()) return;

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json()) as {
        errors?: Partial<Record<FieldName, string>>;
        error?: string;
      };
      if (response.status === 422 && payload.errors) {
        setErrors(payload.errors);
        setStatus("idle");
        return;
      }
      if (!response.ok) throw new Error(payload.error || "Could not send the message.");
      setStatus("sent");
      setValues({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus("error");
      setServerError(error instanceof Error ? error.message : "Could not send the message.");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-mint/40 bg-mint/5 p-8 text-center">
        <CheckCircle2 className="mx-auto size-7 text-mint" />
        <h3 className="mt-4 text-[17px] font-semibold tracking-tight">Message received</h3>
        <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted">
          Thanks for reaching out — it landed in the inbox and will get a reply shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-line px-4 py-2 text-[12.5px] text-muted transition-colors hover:text-fg"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.slice(0, 2).map((field) => (
          <Field
            key={field.name}
            {...field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={(value) => update(field.name, value)}
          />
        ))}
      </div>
      <Field
        {...FIELDS[2]}
        value={values.subject}
        error={errors.subject}
        onChange={(value) => update("subject", value)}
      />

      <div>
        <label htmlFor="message" className="mono-label">
          Message
        </label>
        <textarea
          id="message"
          rows={6}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="What are you building, and what do you need from me?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(
            "mt-2 w-full resize-y rounded-xl border bg-surface/40 px-4 py-3 text-[14px] outline-none transition-colors placeholder:text-muted/70 focus:border-accent",
            errors.message ? "border-red-500/60" : "border-line",
          )}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-red-400">
            <AlertCircle className="size-3" /> {errors.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p className="flex items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/5 px-3 py-2 text-[12px] text-red-400">
          <AlertCircle className="size-3.5" /> {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3.5 text-[13.5px] font-medium text-bg transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  type,
  placeholder,
  value,
  error,
  onChange,
}: {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={name} className="mono-label">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          "mt-2 w-full rounded-xl border bg-surface/40 px-4 py-3 text-[14px] outline-none transition-colors placeholder:text-muted/70 focus:border-accent",
          error ? "border-red-500/60" : "border-line",
        )}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-red-400">
          <AlertCircle className="size-3" /> {error}
        </p>
      )}
    </div>
  );
}
