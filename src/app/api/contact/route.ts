import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { escapeHtml, parseContact } from "@/lib/contact";

const TO = "kushalkrishnappa333@gmail.com";

/** A plain page for a native form post: someone who presses send before the page's JS loads (or without JS)
 *  would otherwise land on raw JSON. Back keeps what they typed, so a failure says to use it. */
function page(status: number, msg: string) {
  const ok = status < 400;
  const a = 'style="color:inherit"';
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${ok ? "Message sent" : "Message not sent"} — Kushal Krishnappa</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;padding:16px;background:#242336;color:#cdd6f4;font:15px/1.5 ui-monospace,Menlo,monospace"><main><p>${ok ? "✓" : "✗"} ${escapeHtml(msg)}</p>${ok ? "" : `<p>Press Back to return to your message, or email <a ${a} href="mailto:${TO}">${TO}</a>.</p>`}<p><a ${a} href="/#contact">cd ~ — back to the portfolio</a></p></main>`;
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8" } });
}

// shortcut: no per-IP rate limit (in-memory state doesn't survive serverless instances);
// the honeypot + origin check stop drive-by bots. Add Upstash/Netlify rate limiting if spam gets through.
export async function POST(request: Request) {
  const ct = request.headers.get("content-type") ?? "";
  const isForm = ct.includes("application/x-www-form-urlencoded") || ct.includes("multipart/form-data");
  const reply = (status: number, json: { error: string } | { message: string }) =>
    isForm ? page(status, "error" in json ? json.error : "Message sent. I'll get back to you soon.") : NextResponse.json(json, { status });

  // Browsers always send Origin on a POST; refuse cross-site posts. Compare with the Host
  // header (not request.url, which can be internal behind Netlify's proxy).
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && origin.replace(/^https?:\/\//, "") !== host) {
    return reply(403, { error: "Forbidden." });
  }

  let body: unknown;
  try {
    body = isForm ? Object.fromEntries(await request.formData()) : await request.json(); // parseContact rejects non-string (file) values
  } catch {
    return reply(400, { error: "Invalid request." });
  }

  const parsed = parseContact(body);
  if (!parsed.ok) {
    // Bots that fill the honeypot get the same success a person would, and no email is sent.
    if ("spam" in parsed) return reply(200, { message: "Email sent successfully!" });
    return reply(400, { error: parsed.error });
  }

  const { EMAIL_USER, EMAIL_PASS } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error("Contact form: EMAIL_USER / EMAIL_PASS are not set");
    return reply(500, { error: "Failed to send email. Please try again later." });
  }

  const { name, email, message } = parsed.data;
  const [n, e, m] = [name, email, message].map(escapeHtml);
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASS }, // Gmail App Password
    });
    await transporter.sendMail({
      from: EMAIL_USER,
      to: TO,
      subject: `Portfolio Contact: Message from ${name}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}\n\n— Sent from the portfolio contact form`,
      html: `
        <div style="font-family: monospace; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #10b981;">New Contact Form Submission</h2>
          <hr style="border: 1px solid #374151;">
          <p><strong>Name:</strong> ${n}</p>
          <p><strong>Email:</strong> ${e}</p>
          <hr style="border: 1px solid #374151;">
          <h3>Message:</h3>
          <p style="background: #1f2937; padding: 15px; border-left: 3px solid #10b981;">${m.replace(/\n/g, "<br>")}</p>
          <hr style="border: 1px solid #374151;">
          <p style="color: #6b7280; font-size: 12px;">Sent from your portfolio contact form</p>
        </div>
      `,
    });
    return reply(200, { message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    return reply(500, { error: "Failed to send email. Please try again later." });
  }
}
