import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { escapeHtml, parseContact } from "@/lib/contact";

// shortcut: no per-IP rate limit (in-memory state doesn't survive serverless instances);
// the honeypot + origin check stop drive-by bots. Add Upstash/Netlify rate limiting if spam gets through.
export async function POST(request: Request) {
  // Browsers always send Origin on a POST; refuse cross-site posts. Compare with the Host
  // header (not request.url, which can be internal behind Netlify's proxy).
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && origin.replace(/^https?:\/\//, "") !== host) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseContact(body);
  if (!parsed.ok) {
    // Bots that fill the honeypot get the same success a person would, and no email is sent.
    if ("spam" in parsed) return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 });
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const { EMAIL_USER, EMAIL_PASS } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error("Contact form: EMAIL_USER / EMAIL_PASS are not set");
    return NextResponse.json({ error: "Failed to send email. Please try again later." }, { status: 500 });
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
      to: "kushalkrishnappa333@gmail.com",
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
    return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Failed to send email. Please try again later." }, { status: 500 });
  }
}
