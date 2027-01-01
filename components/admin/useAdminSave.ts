"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

type SaveArgs = {
  resource: string;
  action?: "save" | "delete" | "read";
  payload?: Record<string, unknown>;
  id?: string;
};

/** Thin wrapper over the guarded /api/admin endpoint. */
export function useAdminSave() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const save = useCallback(
    async ({ resource, action = "save", payload, id }: SaveArgs) => {
      setSaving(true);
      setError("");
      setSaved(false);
      try {
        const response = await fetch("/api/admin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ resource, action, payload, id }),
        });
        const body = (await response.json()) as { error?: string };
        if (!response.ok) throw new Error(body.error || "Could not save.");
        setSaved(true);
        router.refresh();
        setTimeout(() => setSaved(false), 2500);
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not save.");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [router],
  );

  return { saving, saved, error, save, setError };
}
