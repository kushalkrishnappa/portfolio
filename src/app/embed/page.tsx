import type { Metadata } from "next";
import { profile } from "@/data/profile";
import Dots from "@/app/components/tui/Dots";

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
    <main id="main" className="grid h-dvh place-items-center overflow-hidden p-[1ch]">
      <h1 className="sr-only">{profile.name}</h1>
      <a
        href={SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        box-="round"
        className="pane block w-full max-w-[100ch] no-underline [@media(max-height:260px)]:pt-[1lh] [@media(max-height:260px)]:pb-[.5lh]"
        aria-label={`${profile.name} — open kushalkrishnappa.com`}
      >
        <span className="pane-title"><span className="k">$</span> whoami</span>
        <span className="block font-bold leading-none text-[var(--foreground0)] text-[clamp(28px,9vw,80px)] tracking-tight">
          {profile.name}
        </span>
        <span className="mt-[1lh] block">
          <Dots items={[profile.role, ...profile.nowLine.split(" · ")].map((x, i) => <span key={x} className={i ? "text-[var(--foreground1)]" : "accent"}>{x}</span>)} />
        </span>
        <span className="mt-[.5lh] block dim">
          → kushalkrishnappa.com<span className="cursor" aria-hidden="true" />
        </span>
      </a>
    </main>
  );
}
