import type { Metadata } from "next";
import { profile } from "@/data/profile";

// Standalone signature for iframe embedding (recruiter messages, email):
// one TUI box, no nav, no scroll. Fluid type keeps the name dominant from ~600×200 up.
export const metadata: Metadata = {
  title: "Signature",
  description: `${profile.name} — ${profile.role}`,
  robots: { index: false, follow: false },
};

const SITE_URL = "https://kushalkrishnappa.com";

export default function EmbedSignature() {
  return (
    <main className="grid h-dvh place-items-center overflow-hidden p-[1ch]">
      <a
        href={SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        box-="round"
        className="pane block w-full max-w-[100ch] no-underline"
        aria-label={`${profile.name} — open kushalkrishnappa.com`}
      >
        <span className="pane-title"><span className="k">$</span> whoami</span>
        <span className="block font-bold leading-none text-[var(--foreground0)] text-[clamp(28px,9vw,96px)] tracking-tight">
          {profile.name}
        </span>
        <span className="mt-[1lh] block">
          <span className="accent">{profile.role}</span>
          <span className="dim"> · </span>
          <span className="text-[var(--foreground1)]">{profile.nowLine}</span>
        </span>
        <span className="mt-[.5lh] block dim">
          → kushalkrishnappa.com<span className="cursor" aria-hidden="true" />
        </span>
      </a>
    </main>
  );
}
