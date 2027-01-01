"use client";

import { Mail, Trash2 } from "lucide-react";
import type { Message } from "@/lib/content";
import { PanelHeader } from "./ui";
import { useAdminSave } from "./useAdminSave";
import { formatDate } from "@/lib/utils";

export function MessagesPanel({ messages }: { messages: Message[] }) {
  const { error, save } = useAdminSave();

  return (
    <div className="space-y-5">
      <PanelHeader
        title="Contact submissions"
        subtitle={`${messages.filter((m) => !m.read).length} unread of ${messages.length}`}
      />

      {messages.length === 0 && (
        <p className="text-[12.5px] text-muted">No messages yet. Submissions from the contact form land here.</p>
      )}

      <ul className="divide-y divide-line">
        {messages.map((message) => (
          <li key={message.id} className="py-4">
            <div className="flex flex-wrap items-center gap-2">
              {!message.read && <span className="size-1.5 rounded-full bg-mint" aria-label="Unread" />}
              <p className="text-[13.5px] font-medium">{message.subject}</p>
              <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
                {formatDate(message.createdAt)}
              </span>
              <div className="ml-auto flex items-center gap-1.5">
                <a
                  href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`}
                  className="grid size-8 place-items-center rounded-lg border border-line text-muted hover:text-fg"
                  aria-label={`Reply to ${message.name}`}
                >
                  <Mail className="size-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => void save({ resource: "message", action: "read", id: message.id })}
                  className="rounded-lg border border-line px-2.5 py-1.5 font-mono text-[9px] tracking-[0.12em] uppercase text-muted hover:text-fg"
                >
                  {message.read ? "read" : "mark read"}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!window.confirm("Delete this message?")) return;
                    await save({ resource: "message", action: "delete", id: message.id });
                  }}
                  className="grid size-8 place-items-center rounded-lg border border-line text-muted hover:border-red-500/50 hover:text-red-400"
                  aria-label="Delete message"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-1 text-[11.5px] text-muted">
              {message.name} · {message.email}
            </p>
            <p className="mt-2 max-w-3xl text-[12.5px] leading-relaxed whitespace-pre-wrap text-fg/80">
              {message.message}
            </p>
          </li>
        ))}
      </ul>
      {error && <p className="text-[11.5px] text-red-400">{error}</p>}
    </div>
  );
}
