"use client";

import React, { useState, useRef } from "react";
import { SocialLinks } from "./Brand";
import { MessageCircle } from "lucide-react";

const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/^\+/, "");
const hasWhatsApp = whatsapp && /^[1-9]\d{7,14}$/.test(whatsapp);
const errors: Record<number, string> = {
  400: "Check your email address and fill in every field.",
  403: "Please reopen the portfolio in a new tab and try again.",
  429: "Please wait a moment before sending again.",
  503: "Email is not configured yet. Please use another contact option.",
  504: "Delivery timed out. Your message may still arrive.",
};

interface ContactFormProps {
  onClose: () => void;
}

export default function ContactForm({ onClose }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(
    null,
  );

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    const form = formRef.current;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok || !(await response.json()).ok) {
        setError(errors[response.status] ?? "Email delivery failed. Your draft is still here.");
        setSubmitStatus("error");
        return;
      }
      form.reset();
      setSubmitStatus("success");
      setTimeout(() => {
        setSubmitStatus(null);
        onClose();
      }, 2000);
    } catch {
      setError("Couldn’t reach the mail service. Check your connection and try again.");
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={sendEmail}>
      <h2>Get in touch</h2>
      <SocialLinks />
      <p>Have a project in mind or want to collaborate?</p>
      <label>
        Name
        <input name="user_name" maxLength={100} required />
      </label>
      <label>
        Email
        <input type="email" name="user_email" maxLength={254} required />
      </label>
      <label>
        Subject
        <input name="subject" maxLength={160} required />
      </label>
      <label>
        Message
        <textarea name="message" maxLength={5000} rows={4} required />
      </label>
      <div className="contact-actions">
      <button
        className="primary"
        disabled={isSubmitting || submitStatus === "success"}
      >
        {isSubmitting
          ? "Sending…"
          : submitStatus === "success"
            ? "Message sent"
            : "Send message"}
      </button>
      {hasWhatsApp && (
        <button
          type="button"
          className="whatsapp"
          onClick={() => {
            const fields = new FormData(formRef.current!);
            const text = ["subject", "message"]
              .map(name => String(fields.get(name) ?? "").trim())
              .filter(Boolean).join("\n\n");
            window.open("https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text),
              "_blank", "noopener,noreferrer");
          }}
        >
          <MessageCircle /> Open WhatsApp
        </button>
      )}
      </div>
      {hasWhatsApp && <small>Review your subject and message in WhatsApp, then tap Send.</small>}
      {submitStatus === "error" && (
        <p role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
