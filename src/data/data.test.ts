import { describe, it, expect } from "vitest";

import { profile } from "./profile";
import { skillGroups } from "./skills";
import { education } from "./education";
import { publications } from "./publications";
import { certifications } from "./certifications";
import { experience } from "./experience";
import { caseStudies } from "./caseStudies";
import fs from "node:fs";
import path from "node:path";

// Private material must never ship: internal Jira keys (PENG-####) or
// internal PR / ticket numbers (#NNN+).
const PRIVATE_DENYLIST = /PENG-\d|#\d{3,}/;

function collectStrings(value: unknown, acc: string[]): string[] {
  if (typeof value === "string") {
    acc.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, acc);
  } else if (value && typeof value === "object") {
    for (const v of Object.values(value as Record<string, unknown>)) {
      collectStrings(v, acc);
    }
  }
  return acc;
}

const allData: Record<string, unknown> = {
  profile,
  skillGroups,
  education,
  publications,
  certifications,
  experience,
  caseStudies,
};

const SRC = path.resolve(__dirname, "..");
/** Every shipped source file under src/ (components, pages, data), minus tests. */
function shippedSources(dir = SRC): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return shippedSources(p);
    return /\.(tsx?|css)$/.test(e.name) && !/\.test\.ts$/.test(e.name) ? [p] : [];
  });
}

describe("data layer — private denylist", () => {
  it("contains no private Jira keys or PR/ticket numbers", () => {
    const offenders: string[] = [];
    for (const [name, data] of Object.entries(allData)) {
      for (const s of collectStrings(data, [])) {
        if (PRIVATE_DENYLIST.test(s)) {
          offenders.push(`${name}: ${s}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe("shipped copy — retired claims", () => {
  // The old projects / impact data is gone; these guard the whole shipped
  // source so the claims cannot come back anywhere on the site.
  const files = shippedSources();

  it("never claims Auth Server or kvstore", () => {
    const hits = files.filter((f) => /Auth Server|kvstore/i.test(fs.readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });

  it("never states the retired 90% automation / MTTD metric", () => {
    // "90% coverage gate" (Beacon) and "availability above 90%" are allowed; the old
    // "90% automation" and "MTTD −90%" claims are not. Copy lives in .ts/.tsx.
    const retired = /automat\w*[^.\n]{0,40}90\s?%|90\s?%[^.\n]{0,40}automat|MTT[DR][^.\n]{0,30}90\s?%|90\s?%[^.\n]{0,30}MTT[DR]/i;
    const hits = files.filter((f) => /\.tsx?$/.test(f) && retired.test(fs.readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });

  it("keeps the floor exclusions off the site", () => {
    // someone else's record or work (see the content inventory, floor exclusions)
    const floor = new RegExp(
      [["spot", "award"], ["you", "tube"], ["leet", "code"], ["lend", "wise"], ["hacker", "rank"]].map((w) => w.join("")).join("|"),
      "i",
    );
    const hits = files.filter((f) => /\.tsx?$/.test(f) && floor.test(fs.readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });

  it("uses no internal tool, table, route or service names", () => {
    const internal = new RegExp(
      [
        ["pu", "ca"], ["ral", "ph"], ["cnapp-", "(api|consumer|dashboard)"], ["external", "-api"], ["ai_", "notify"],
        ["notification", "_settings"], ["service_identity", "_links"], ["customer_api", "_tokens"], ["assets", "db"],
        ["un", "ext"], ["auto sim", " rehab"],
      ]
        .map(([a, b]) => `\\b${a}${b}\\b`)
        .join("|"),
      "i",
    );
    const hits = files.filter((f) => /\.tsx?$/.test(f) && internal.test(fs.readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });

  it("contains no private Jira keys or PR/ticket numbers in any component copy", () => {
    const jsx = (src: string) => (src.match(/>[^<>{}]+</g) ?? []).join("\n");
    const hits = files.filter((f) => f.endsWith(".tsx") && PRIVATE_DENYLIST.test(jsx(fs.readFileSync(f, "utf8"))));
    expect(hits).toEqual([]);
  });
});

describe("profile — retired RA role", () => {
  // Assembled from parts so a repo-wide grep for the retired role stays empty.
  const RA = new RegExp(
    [["research", "assistant"], ["systems", "research"], ["xi", "ang"]]
      .map((parts) => parts.join(parts[0] === "xi" ? "" : " "))
      .join("|"),
    "i",
  );

  it("mentions the retired role nowhere in the profile", () => {
    const hits = collectStrings(profile, []).filter((s) => RA.test(s));
    expect(hits).toEqual([]);
  });

  it("uses the Northeastern now-line", () => {
    expect(profile.nowLine).toBe("MS CS @ Northeastern · open to full-time from May 2027");
  });
});

describe("binding content rules", () => {
  const siteDir = path.join(SRC, "app/components/site");
  const siteFiles = fs.existsSync(siteDir) ? shippedSources(siteDir).filter((f) => f.endsWith(".tsx")) : [];
  const pageFiles = shippedSources(path.join(SRC, "app")).filter((f) => path.basename(f) === "page.tsx");
  const text = [
    ...[...siteFiles, ...pageFiles].map((f) => fs.readFileSync(f, "utf8")),
    // canvas copy; quoted hex colours are dropped, or "#14213d" reads as a PR number
    ...["lib/plates.ts", "lib/fleetGame.ts"].map((f) => fs.readFileSync(path.join(SRC, f), "utf8").replace(/"#[0-9a-f]{6}"/gi, "")),
    collectStrings({ profile, experience, caseStudies, education, certifications, publications, skillGroups }, []).join("\n"),
  ].join("\n");

  it("scans the site components", () => {
    expect(siteFiles.length).toBeGreaterThan(0);
  });

  it("credits authorship the defensible way (floor)", () => {
    expect(text).not.toMatch(/(built|wrote)[^.]{0,40}(key lifecycle|token (create|lifecycle)|lifecycle endpoints)/i);
    expect(text).not.toMatch(/(wrote|built|authored)[^.]{0,30}eBPF (programs?|sensor)/i);
    expect(text).not.toMatch(/dsapanicle/i);
  });

  it("never claims customers", () => {
    expect(text).not.toMatch(/customer/i);
  });

  it("never mentions Research Assistant or Auth Server in shipped src", () => {
    const hits = shippedSources().filter((f) => /Research Assistant|Auth Server/.test(fs.readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
    expect(text).not.toMatch(/Research Assistant|Auth Server/);
  });

  it("keeps private ids out of the site copy", () => {
    expect(PRIVATE_DENYLIST.test(text)).toBe(false);
  });
});

describe("experience → case links", () => {
  it("points every bullet's case at a real case study", () => {
    const ids = new Set(caseStudies.map((c) => c.id));
    for (const r of experience) for (const b of r.bullets) if (b.case) expect(ids).toContain(b.case);
  });
});

describe("education, publications, certifications", () => {
  it("counts every skill once", () => {
    const skills = skillGroups.flatMap((g) => g.skills);
    expect(new Set(skills).size).toBe(skills.length);
  });

  it("lists the Northeastern MS CS (4.0, May 2027) first, then the undergrad degree", () => {
    const [ms, bt] = education;
    expect(ms.school).toBe("Northeastern University");
    expect(ms.degree).toMatch(/M\.S\. Computer Science/);
    expect(ms.gpa).toMatch(/^4\.0/);
    expect(ms.period).toMatch(/May 2027$/);
    expect(bt?.school).toBe("PES University");
  });

  it("dates the publication IEEE CONECCT 2022", () => {
    expect(publications[0]).toMatchObject({ venue: "IEEE CONECCT", year: "2022" });
    expect(publications[0].url).toMatch(/^https:\/\/ieeexplore\.ieee\.org\//);
  });

  it("has a name for every certification", () => {
    expect(certifications.length).toBeGreaterThan(0);
    for (const c of certifications) expect(c.name.trim().length).toBeGreaterThan(0);
  });
});
