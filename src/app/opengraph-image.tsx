import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";

// OG card in the blueprint look: paper, faint grid, ink frame. Fonts are ASCII + a few punctuation
// subsets of IBM Plex Mono (OFL) in src/assets/og, so the build never fetches; re-subset if new glyphs are used.
export const alt = `${profile.name} — Backend & Platform Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f6f1e6";
const INK = "#14213d";
const SOFT = "#4a5470";
const RED = "#b8321a";
const GRID = "rgba(20,62,130,.09)";

const font = (f: string) => readFile(join(process.cwd(), "src/assets/og", f));

export default async function OpengraphImage() {
  const [bold, regular] = await Promise.all([font("IBMPlexMono-Bold-subset.ttf"), font("IBMPlexMono-Regular-subset.ttf")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 36, backgroundColor: PAPER, backgroundImage: `linear-gradient(${GRID} 2px, transparent 2px), linear-gradient(90deg, ${GRID} 2px, transparent 2px)`, backgroundSize: "24px 24px", fontFamily: "Mono", color: SOFT, fontSize: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, border: `4px solid ${INK}`, padding: "52px 52px 40px" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, color: INK, letterSpacing: -3, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 38, color: RED, fontWeight: 700 }}>{profile.role}</div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 26 }}>MS CS @ Northeastern · open to full-time May 2027</div>
          <div style={{ display: "flex", marginTop: "auto", paddingTop: 24, borderTop: `2px solid ${INK}`, gap: 14 }}>
            <span style={{ color: RED, fontWeight: 700 }}>5 h+ → ~10 min</span>
            <span>testbed recovery across a 9,000+ VM fleet</span>
          </div>
          <div style={{ display: "flex", marginTop: 10, color: INK }}>RoonCyber.AI · Everpure (Pure Storage) · Mercedes-Benz R&amp;D</div>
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
