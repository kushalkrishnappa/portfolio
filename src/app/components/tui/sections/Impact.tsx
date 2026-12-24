import "./Impact.css";
import { caseStudies } from "@/data/caseStudies";
import Dots from "../Dots";

const caseLabel = (id: string) => `case study: ${caseStudies.find((c) => c.id === id)?.title}`;

// Figures from the Dec 2026 résumé. Context lines stay ≤45 chars.
const STATS = [
  { n: "9 of 12", ctx: "engineers adopted the dev harness I co-built", at: "RoonCyber.AI", id: "harness" },
  { n: "0 dupes", ctx: "or dropped alerts, by design", at: "RoonCyber.AI", id: "alerts" },
  { n: "3 weeks", ctx: "takeover to launch, on the board's date", at: "RoonCyber.AI", id: "identities" },
  { n: "~7×", ctx: "fewer peak DB reads after the retry-storm fix", at: "Pure Storage", id: "rollout" },
];

/** Headline numbers: one before/after bar for the biggest win, then a grid. */
export default function Impact() {
  return (
    <div className="flex flex-col gap-[1lh]">
      <figure>
        <figcaption>
          {/* the page's biggest win reads at the same scale as the grid below, not smaller */}
          <strong className="block leading-[1.2] text-[1.6em] text-[var(--foreground0)]">5 h+ → ~10 min</strong>
          <Dots items={[
            <span key="a" className="text-[var(--foreground1)]">testbed recovery</span>,
            <span key="b" className="text-[var(--foreground1)]">9,000+ VM fleet</span>,
            <span key="c" className="dim">Pure Storage <a href="#case-fleet" aria-label={caseLabel("fleet")} className="dim underline pointer-coarse:py-[12px] pointer-coarse:-my-[12px]">→ case</a></span>,
          ]} />
        </figcaption>
        <div aria-hidden="true" className="mt-[.5lh] grid grid-cols-[7ch_1fr_8ch] gap-x-[1ch]">
          <span className="dim">before</span>
          <span className="impact-bar" style={{ width: "100%" }} />
          <span className="dim">5 h+</span>
          <span className="dim">after</span>
          {/* 10 min / 300 min ≈ 3.3%, floored to one cell so it stays visible */}
          <span className="impact-bar impact-bar-after" style={{ width: "max(1ch, round(3.3%, 1ch))" }} />
          <span className="accent">~10 min</span>
        </div>
      </figure>

      <ul className="grid grid-cols-2 gap-x-[2ch] gap-y-[1.5lh] sm:gap-x-[4ch] lg:grid-cols-4">
        {STATS.map((s) => (
          <li key={s.ctx} className="impact-cell flex flex-col">
            <strong className={`block leading-[1.2] ${s.n.length > 8 ? "text-[1.2em] sm:text-[1.6em]" : "text-[1.6em]"} text-[var(--foreground0)]`}>{s.n}</strong>
            <span className="block text-balance">{s.ctx.split(/(\S+-\S+)/).map((w, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{w}</span> : w))}</span>{/* hyphenated words never split across lines */}
            <span className="block dim mt-auto">{s.at} <a href={`#case-${s.id}`} aria-label={caseLabel(s.id)} className="dim whitespace-nowrap max-sm:block max-sm:w-max pointer-coarse:py-[12px] pointer-coarse:-my-[12px]">→ case</a></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
