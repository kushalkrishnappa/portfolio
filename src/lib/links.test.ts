import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import nextConfig from "../../next.config";
import { RESUME_HREF } from "@/app/components/tui/sections";

// A renamed file in public/ would otherwise turn /resume (and the résumé buttons) into quiet 404s.
const inPublic = (href: string) => fs.existsSync(path.join(process.cwd(), "public", href));

describe("links into public/", () => {
  it("the résumé link points at a real file", () => {
    expect(inPublic(RESUME_HREF)).toBe(true);
  });

  it("every redirect to a static file lands on one", async () => {
    const files = (await nextConfig.redirects!()).map((r) => r.destination).filter((d) => /\.\w+$/.test(d));
    expect(files.length).toBeGreaterThan(0);
    for (const d of files) expect(inPublic(d), d).toBe(true);
  });
});
