import { describe, expect, it } from "vitest";
import { escapeHtml, LIMITS, mailtoBody, parseContact } from "./contact";

const good = { name: "Ada", email: "ada@example.com", message: "Hi" };

describe("parseContact", () => {
  it("accepts a valid message and trims it", () => {
    expect(parseContact({ ...good, name: "  Ada  " })).toEqual({ ok: true, data: good });
  });
  it("rejects non-objects, missing and non-string fields", () => {
    expect(parseContact(null)).toMatchObject({ ok: false, error: expect.any(String) });
    expect(parseContact({ ...good, message: 42 })).toMatchObject({ ok: false, error: "All fields are required." });
    expect(parseContact({ ...good, name: "   " })).toMatchObject({ ok: false });
  });
  it("rejects bad or header-breaking emails", () => {
    expect(parseContact({ ...good, email: "nope" })).toMatchObject({ ok: false });
    expect(parseContact({ ...good, email: "a@b.co\r\nBcc: x@y.z" })).toMatchObject({ ok: false });
  });
  it("caps lengths", () => {
    expect(parseContact({ ...good, message: "x".repeat(5001) })).toMatchObject({ ok: false, error: "Message is too long." });
  });
  it("accepts input exactly at the limits the form's maxLength allows", () => {
    const email = "a".repeat(LIMITS.email - "@example.com".length) + "@example.com";
    expect(parseContact({ name: "x".repeat(LIMITS.name), email, message: "x".repeat(LIMITS.message) })).toMatchObject({ ok: true });
  });
  it("collapses line breaks in the name (it goes into the Subject)", () => {
    expect(parseContact({ ...good, name: "A\r\nBcc: x" })).toMatchObject({ ok: true, data: { name: "A Bcc: x" } });
  });
  it("flags a filled honeypot as spam", () => {
    expect(parseContact({ ...good, website: "http://spam" })).toEqual({ ok: false, spam: true });
  });
});

describe("escapeHtml", () => {
  it("escapes markup", () => {
    expect(escapeHtml(`<img src=x onerror="a">&'`)).toBe("&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;");
  });
});

describe("mailtoBody", () => {
  it("passes a short message through, encoded", () => {
    expect(mailtoBody("Hi there\nAda")).toBe(encodeURIComponent("Hi there\nAda"));
  });
  it("cuts a long message to fit a mailto link, with a note", () => {
    for (const msg of ["x".repeat(LIMITS.message), "é\n".repeat(2500)]) {
      const body = mailtoBody(msg);
      expect(body.length).toBeLessThanOrEqual(1800);
      expect(decodeURIComponent(body)).toMatch(/paste the rest from the form\]$/);
      expect(msg.startsWith(decodeURIComponent(body).split("…")[0])).toBe(true);
    }
  });
});
