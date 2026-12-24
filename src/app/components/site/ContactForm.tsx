"use client";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { profile } from "@/data/profile";

// `website` is a honeypot: hidden from people, filled by bots, checked by the API.
const EMPTY = { name: "", email: "", message: "", website: "" };

/**
 * Posts { name, email, message } to /api/contact (the route re-checks all three).
 * Inputs are `required` (email `type="email"`) so the browser validates first.
 */
export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setStatus({ type: null, message: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: "Message sent. I'll get back to you soon." });
        setForm(EMPTY);
      } else {
        // 4xx carries a fixable reason (bad email, empty field); 5xx is ours, so offer the direct route
        setStatus({ type: "error", message: res.status < 500 && data.error ? data.error : "Couldn't send right now." });
      }
    } catch {
      setStatus({ type: "error", message: "Couldn't send right now." });
    } finally {
      setSending(false);
    }
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <form method="post" action="/api/contact" onSubmit={onSubmit}>
      <label>Name <input name="name" autoComplete="name" required value={form.name} onChange={onChange} readOnly={sending} /></label>
      <label>Email <input type="email" name="email" autoComplete="email" required value={form.email} onChange={onChange} readOnly={sending} /></label>
      <label>Message <textarea name="message" rows={4} required value={form.message} onChange={onChange} readOnly={sending} /></label>
      {/* Honeypot: hidden and skipped by keyboard and screen readers; bots fill it. */}
      <div className="sr" aria-hidden="true">
        <label>website <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} /></label>
      </div>
      <div>
        <button className="btn" aria-disabled={sending}>{sending ? "Sending…" : "Send"}</button>{" "}
        <output className="mono" aria-live="polite">
          {status.message}
          {/* the draft carries what they typed, so a failed send costs no retyping */}
          {status.type === "error" && <> Or email it to <a href={`mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${form.name || "your site"}`)}&body=${encodeURIComponent(form.message)}`}>{profile.email}</a>.</>}
        </output>
      </div>
    </form>
  );
}
