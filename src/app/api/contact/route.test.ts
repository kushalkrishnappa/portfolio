import { describe, expect, it } from "vitest";
import { POST } from "./route";

// Only paths that return before any email is sent: the honeypot, bad input, cross-site.
const post = (body: string, type: string, origin = "http://localhost:3000") =>
  POST(new Request("http://localhost:3000/api/contact", { method: "POST", body, headers: { "content-type": type, origin, host: "localhost:3000" } }));
const form = (o: Record<string, string>) => new URLSearchParams(o).toString();

describe("POST /api/contact", () => {
  it("answers a native form post (no JS yet) with a page, not JSON", async () => {
    const ok = await post(form({ name: "Bot", email: "b@example.com", message: "x", website: "spam" }), "application/x-www-form-urlencoded");
    expect(ok.status).toBe(200);
    expect(ok.headers.get("content-type")).toMatch(/text\/html/);
    expect(await ok.text()).toContain("✓ Message sent.");

    const bad = await post(form({ name: "<b>x</b>", email: "a@b", message: "hi" }), "application/x-www-form-urlencoded");
    expect(bad.status).toBe(400);
    const html = await bad.text();
    expect(html).toContain("✗ Please enter a valid email address.");
    expect(html).toContain("Press Back to return to your message");
  });

  it("keeps JSON for the JS form", async () => {
    const bad = await post(JSON.stringify({ name: "Ada", email: "ada@example.com" }), "application/json");
    expect(bad.status).toBe(400);
    expect(await bad.json()).toEqual({ error: "All fields are required." });
  });

  it("refuses cross-site posts", async () => {
    expect((await post(form({ website: "x" }), "application/x-www-form-urlencoded", "https://evil.example")).status).toBe(403);
  });
});
