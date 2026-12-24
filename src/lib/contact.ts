/** Validation for the contact form at the /api/contact trust boundary. */

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export type ParseResult =
  | { ok: true; data: ContactMessage }
  | { ok: false; error: string }
  | { ok: false; spam: true };

export const LIMITS = { name: 100, email: 254, message: 5000 } as const; // the form sets these as maxLength too
// One @, no whitespace (so no CR/LF can reach the Reply-To header), a dot in the domain.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseContact(body: unknown): ParseResult {
  if (typeof body !== "object" || body === null) return { ok: false, error: "Invalid request." };
  const b = body as Record<string, unknown>;
  // Honeypot: a hidden field people never fill; bots that do get a silent success.
  if (typeof b.website === "string" && b.website.trim() !== "") return { ok: false, spam: true };

  const out: Partial<ContactMessage> = {};
  for (const key of ["name", "email", "message"] as const) {
    const v = b[key];
    if (typeof v !== "string" || v.trim() === "") return { ok: false, error: "All fields are required." };
    const t = v.trim();
    if (t.length > LIMITS[key]) return { ok: false, error: `${key[0].toUpperCase()}${key.slice(1)} is too long.` };
    out[key] = t;
  }
  if (!EMAIL.test(out.email!)) return { ok: false, error: "Please enter a valid email address." };
  // The name lands in the Subject header: collapse any line breaks.
  out.name = out.name!.replace(/[\r\n]+/g, " ");
  return { ok: true, data: out as ContactMessage };
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** The message as a mailto: body for the form's fallback link. Some mail clients (Windows) won't open
 *  a mailto: URL much over 2,000 characters, so a long message is cut, by encoded length, with a note;
 *  the full text is still in the form, which a failed send doesn't clear. */
export function mailtoBody(message: string, max = 1800): string {
  const note = "…\n\n[cut to fit an email link; paste the rest from the form]";
  if (encodeURIComponent(message).length <= max) return encodeURIComponent(message);
  let m = message;
  while (m && encodeURIComponent(m + note).length > max) m = m.slice(0, Math.floor(m.length * 0.9));
  return encodeURIComponent(m + note);
}
