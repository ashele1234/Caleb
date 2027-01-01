"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/motion/variants";

type FieldName = "name" | "email" | "subject" | "message";

const FIELDS: { name: FieldName; label: string; type: string; placeholder: string }[] = [
  { name: "name", label: "Your name", type: "text", placeholder: "Ada Lovelace" },
  { name: "email", label: "Email", type: "email", placeholder: "you@company.com" },
  { name: "subject", label: "Subject", type: "text", placeholder: "A new product site" },
];

const INPUT =
  "mt-2 w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#7c3aed]";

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
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="rounded-2xl border border-[#7c3aed]/40 bg-[#7c3aed]/10 p-8 text-center"
      >
        <CheckCircle2 className="mx-auto size-7 text-[#c084fc]" />
        <h3 className="mt-4 text-base font-semibold text-white">Message received</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-white/50">
          Thanks for reaching out — it landed in the inbox and will get a reply shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white/60 transition-colors hover:border-white/20 hover:text-white"
        >
          Send another
        </button>
      </motion.div>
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
        <label htmlFor="message" className="text-[10px] tracking-[0.2em] text-white/30 uppercase">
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
          className={cn(INPUT, "resize-y", errors.message ? "border-red-500/60" : "border-white/10")}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-red-400">
            <AlertCircle className="size-3" /> {errors.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p className="flex items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/5 px-3 py-2 text-xs text-red-400">
          <AlertCircle className="size-3.5" /> {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-[#7c3aed]/30 disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Let&apos;s Talk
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
      <label htmlFor={name} className="text-[10px] tracking-[0.2em] text-white/30 uppercase">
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
        className={cn(INPUT, error ? "border-red-500/60" : "border-white/10")}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-red-400">
          <AlertCircle className="size-3" /> {error}
        </p>
      )}
    </div>
  );
}
