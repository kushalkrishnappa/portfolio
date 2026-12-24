import { describe, expect, it } from "vitest";
import { caseStudies } from "@/data/caseStudies";
import { PLATES } from "./plates";

describe("plates", () => {
  it("draws every case study", () => {
    expect(Object.keys(PLATES).sort()).toEqual(caseStudies.map((c) => c.id).sort());
  });
});
