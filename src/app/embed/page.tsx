import type { Metadata } from "next";
import { profile } from "@/data/profile";

// Standalone signature for iframe embedding (recruiter messages, email):
// one bordered card, no nav, no scroll. Fluid type keeps the name dominant from ~600×200 up.
export const metadata: Metadata = {
  title: "Signature",
  description: `${profile.name} — ${profile.role}`,
  robots: { index: false, follow: false },
};

const SITE_URL = "https://kushalkrishnappa.com";

export default function EmbedSignature() {
  return (
    <main id="main" style={{ display: "grid", height: "100dvh", placeItems: "center", overflow: "hidden", padding: 10 }}>
      <a
        href={SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: "block", width: "100%", maxWidth: 900, padding: "14px 22px", border: "2px solid var(--ink)", background: "var(--paper)", boxShadow: "4px 4px 0 var(--ink)", textDecoration: "none" }}
        aria-label={`${profile.name} — open kushalkrishnappa.com`}
      >
        <span style={{ display: "block", fontSize: "clamp(28px,8vw,72px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-.03em" }}>
          {profile.name}
        </span>
        <span style={{ display: "block", marginTop: 8, fontWeight: 600, lineHeight: 1.4 }}>
          {/* each phrase stays whole; its separator trails it so no line starts with "·" */}
          {[profile.role, ...profile.nowLine.split(" · ")].map((s, i, all) => (
            <span key={s}>
              <span style={{ whiteSpace: "nowrap", color: i ? "var(--soft)" : "var(--red)" }}>
                {s}
                {i < all.length - 1 && " ·"}
              </span>{" "}
            </span>
          ))}
        </span>
        <span className="label" style={{ display: "block", marginTop: 6 }}>→ kushalkrishnappa.com</span>
      </a>
    </main>
  );
}
