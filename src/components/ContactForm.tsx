"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { SocialLinks } from "./Brand";

const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/^\+/, "");
const destination = number && /^[1-9]\d{7,14}$/.test(number) ? number : "918799702542";

function openWhatsApp(form: HTMLFormElement) {
  const fields = new FormData(form);
  const draft = ["subject", "message"]
    .map(key => String(fields.get(key) ?? "").trim())
    .filter(Boolean)
    .join("\n\n");
  const url = new URL("https://wa.me/" + destination);
  if (draft) url.searchParams.set("text", draft);
  window.open(url.href, "_blank", "noopener,noreferrer");
}

export default function ContactForm({ onClose }: { onClose?: () => void }) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    // Open during the user's click so the browser does not block it after fetch.
    openWhatsApp(form);
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      });
      if (response.ok && (await response.json()).ok) {
        setStatus("Email accepted. Tap Send in WhatsApp to send your chat message.");
      } else if (response.status === 429) {
        setStatus("Please wait before retrying email. You can still send via WhatsApp.");
      } else {
        setStatus("Email unavailable. Tap Send in WhatsApp or reopen the chat below.");
      }
    } catch {
      setStatus("Couldn’t confirm email delivery. You can still send via WhatsApp.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} onChange={() => setStatus("")}>
      <h2>Get in touch</h2>
      {onClose && <button type="button" onClick={onClose}>Close</button>}
      <SocialLinks />
      <p>Have a project in mind or want to collaborate?</p>
      <label>
        Name
        <input name="user_name" autoComplete="name" maxLength={100} required />
      </label>
      <label>
        Email
        <input type="email" name="user_email" autoComplete="email" maxLength={254} required />
      </label>
      <label>
        Subject
        <input name="subject" maxLength={160} required />
      </label>
      <label>
        Message
        <textarea name="message" maxLength={5000} rows={4} required />
      </label>
      <p className="contact-note">
        Send message submits this form by email and opens WhatsApp with your subject and message. Review the draft and tap Send in WhatsApp.
      </p>
      {status && <p role="status">{status}</p>}
      <div className="contact-actions">
        <button type="submit" className="primary" disabled={sending}>
          {sending ? "Sending email…" : "Send message"}
        </button>
        <button type="button" className="whatsapp"
          onClick={event => openWhatsApp(event.currentTarget.form!)}>
          <MessageCircle /> WhatsApp only
        </button>
      </div>
    </form>
  );
}
