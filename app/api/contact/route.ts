import { NextResponse } from "next/server";
import { readDb, uid, writeDb } from "@/lib/store";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

// Accepts both "name@domain.com" and "Name <name@domain.com>". A malformed
// CONTACT_FROM_EMAIL would make Resend reject every send, so we fall back to
// the default sender instead of dropping the notification.
const SENDER = /^(?:[^<>]*<\s*)?[^\s<>@]+@[^\s<>@]+\.[a-z]{2,}\s*>?$/i;

function senderAddress() {
  const configured = (process.env.CONTACT_FROM_EMAIL || "").trim();
  return SENDER.test(configured) ? configured : "Code With Caleb <onboarding@resend.dev>";
}

type Body = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please share your name.";
  if (!EMAIL.test(email)) errors.email = "That email does not look right.";
  if (subject.length < 3) errors.subject = "A short subject helps.";
  if (message.length < 15) errors.message = "Tell me a little more — at least a sentence.";

  if (Object.keys(errors).length) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const db = await readDb();
  const entry = {
    id: uid("msg"),
    name: name.slice(0, 120),
    email: email.slice(0, 160),
    subject: subject.slice(0, 160),
    message: message.slice(0, 4000),
    createdAt: new Date().toISOString(),
    read: false,
  };

  await writeDb((draft) => {
    draft.messages.unshift(entry);
  });

  // Optional email delivery. Without a key the submission is still stored
  // and visible in the admin inbox, so the form never silently loses a lead.
  const resendKey = process.env.RESEND_API_KEY;
  let delivered = false;
  if (resendKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: senderAddress(),
          to: [db.profile.email],
          reply_to: entry.email,
          subject: `New enquiry — ${entry.subject}`,
          text: `${entry.name} <${entry.email}>\n\n${entry.message}`,
        }),
        signal: AbortSignal.timeout(15000),
      });
      delivered = response.ok;
    } catch {
      delivered = false;
    }
  }

  return NextResponse.json({ ok: true, delivered, id: entry.id });
}
