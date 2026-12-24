import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";

// OG card in the site's TUI (Osmium theme): a terminal window with the name as
// `whoami` output. Fonts are ASCII + box-drawing subsets of JetBrains Mono (OFL)
// in src/assets/og, so the build never fetches; re-subset if new glyphs are used.
export const alt = `${profile.name} — Backend & Platform Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Osmium (@webtui/theme-osmium).
const ROOT = "#14131e";
const SURFACE = "#1f1d2d";
const BORDER = "#353553";
const FG0 = "#c8d5f1";
const FG1 = "#949bb9";
const ACCENT = "#ebb17b";
const OK = "#c9de96";

const font = (f: string) => readFile(join(process.cwd(), "src/assets/og", f));

export default async function OpengraphImage() {
  const [bold, regular] = await Promise.all([font("JetBrainsMono-Bold-subset.ttf"), font("JetBrainsMono-Regular-subset.ttf")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: ROOT, fontFamily: "Mono", color: FG1, fontSize: 24 }}>
        <div style={{ display: "flex", background: SURFACE, padding: "10px 28px", gap: 28 }}>
          <span style={{ color: ACCENT, fontWeight: 700 }}>kushal</span>
          <span style={{ marginLeft: -28 }}>@</span>
          <span style={{ marginLeft: -28, color: FG0, fontWeight: 700 }}>krishnappa</span>
          <span style={{ marginLeft: "auto", color: ACCENT }}>[résumé ↓]</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, margin: "36px 44px 30px", border: `2px solid ${BORDER}`, borderRadius: 10, padding: "48px 48px 36px", position: "relative" }}>
          <div style={{ position: "absolute", top: -18, left: 28, background: ROOT, padding: "0 12px", display: "flex", gap: 12, color: FG0, fontWeight: 700 }}>
            <span style={{ color: ACCENT }}>$</span>whoami
          </div>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, color: FG0, letterSpacing: -3, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: ACCENT, fontWeight: 700 }}>Backend &amp; platform engineer</div>
          <div style={{ display: "flex", marginTop: 14, fontSize: 26 }}>MS CS @ Northeastern · open to full-time May 2027</div>
          <div style={{ display: "flex", marginTop: "auto", fontSize: 24, gap: 14 }}>
            <span style={{ color: OK }}>→</span>
            <span style={{ color: FG0, fontWeight: 700 }}>5+ h → ~10 min</span>
            <span>testbed recovery across a 9,000+ VM fleet</span>
          </div>
          <div style={{ display: "flex", marginTop: 10, fontSize: 24, gap: 14 }}>
            <span style={{ color: OK }}>→</span>
            <span style={{ color: FG0 }}>RoonCyber.AI · Everpure (Pure Storage) · Mercedes-Benz R&amp;D</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Mono", data: bold, weight: 700, style: "normal" },
        { name: "Mono", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
