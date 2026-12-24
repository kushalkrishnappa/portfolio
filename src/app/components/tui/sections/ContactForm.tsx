"use client";
import { useId, useState, type ChangeEvent, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { LIMITS, mailtoBody } from "@/lib/contact";

// `website` is a honeypot: hidden from people, filled by bots, checked by the API.
const EMPTY = { name: "", email: "", message: "", website: "" };

/**
 * Posts { name, email, message } to /api/contact (the route re-checks all three).
 * Inputs are `required` (email `type="email"`) so the browser validates first.
 */
export default function ContactForm() {
  const uid = useId();
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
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

  const field = "w-full min-w-0 h-auto px-[1ch] py-[.25lh] pointer-coarse:py-[9px] border border-[var(--dim)] user-invalid:border-[var(--warn)] focus:border-[var(--accent)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--accent)]";
  return (
    <form method="post" action="/api/contact" onSubmit={onSubmit} aria-labelledby={`${uid}-cap`} className="flex flex-col gap-[1lh]">
      <h3 id={`${uid}-cap`} className="dim"><span aria-hidden="true"># </span>send a message</h3>
      <div className="grid gap-[1lh] sm:grid-cols-2 sm:gap-x-[2ch]">
        <label className="flex flex-col">
          <span><span className="hi">name</span><span className="dim">:</span></span>
          <input type="text" name="name" autoComplete="name" required maxLength={LIMITS.name} value={form.name} onChange={onChange} disabled={sending} className={field} />
        </label>
        <label className="flex flex-col">
          <span><span className="hi">email</span><span className="dim">:</span></span>
          <input type="email" name="email" autoComplete="email" required maxLength={LIMITS.email} value={form.email} onChange={onChange} disabled={sending} className={field} />
        </label>
      </div>
      <label className="flex flex-col">
        <span><span className="hi">message</span><span className="dim">:</span></span>
        <textarea name="message" rows={4} required maxLength={LIMITS.message} value={form.message} onChange={onChange} disabled={sending} className={field} />
      </label>
      {/* Honeypot: off-screen and skipped by keyboard and screen readers; bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>website <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} /></label>
      </div>
      <div className="flex flex-wrap items-center gap-x-[2ch] gap-y-[1lh]">
        <button type="submit" disabled={sending} className="font-bold [--button-primary:var(--accent)]">
          {sending ? "sending…" : <>send message<span aria-hidden="true">{"\u00a0⏎"}</span></>}
        </button>
        <p role="status" aria-live="polite" className={status.type === "success" ? "ok" : status.type === "error" ? "hi" : "dim"}>
          {status.type === "error" && "✗ "}{status.type === "success" && "✓ "}
          {status.message || "Goes straight to my inbox."}
          {/* the draft carries what they typed, so a failed send costs no retyping */}
          {status.type === "error" && <> Or email it to <a href={`mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${form.name || "your site"}`)}&body=${mailtoBody(form.message)}`} className="hi">{profile.email}</a>.</>}
        </p>
      </div>
    </form>
  );
}
