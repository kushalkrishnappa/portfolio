import { describe, it, expect } from "vitest";
import { caseStudies, sideProjects } from "./caseStudies";

const visible = (line: string) => [...line.replace(/[{}⟦⟧]/g, "")].length;

describe("case studies", () => {
  it("diagrams fit in 76 columns", () => {
    const wide = caseStudies.flatMap((c) => c.diagram.split("\n").filter((l) => visible(l) > 76).map((l) => `${c.id}: ${l}`));
    expect(wide).toEqual([]);
  });

  it("diagram markup is balanced on every line", () => {
    const bad = caseStudies.flatMap((c) =>
      c.diagram.split("\n").filter((l) => /\{[^}]*$|^[^{]*\}|⟦[^⟧]*$|^[^⟦]*⟧/.test(l)).map((l) => `${c.id}: ${l}`),
    );
    expect(bad).toEqual([]);
  });

  it("metric context lines stay short", () => {
    expect(caseStudies.filter((c) => c.context.length > 45).map((c) => c.id)).toEqual([]);
  });

  it("ids are unique and side projects link only to GitHub", () => {
    expect(new Set(caseStudies.map((c) => c.id)).size).toBe(caseStudies.length);
    expect(sideProjects.filter((p) => p.href && !p.href.startsWith("https://github.com/"))).toEqual([]);
  });
});
