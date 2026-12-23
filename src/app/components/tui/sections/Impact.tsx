import "./Impact.css";

// Figures from the Dec 2026 résumé. Context lines stay ≤45 chars.
const STATS = [
  { n: "9 of 12", ctx: "engineers adopted the AI workflow I co-built", at: "RoonCyber.AI", id: "harness" },
  { n: "0 dupes", ctx: "and 0 dropped alerts across tenants · <\u00a060\u00a0s", at: "RoonCyber.AI", id: "alerts" },
  { n: "3 wks", ctx: "takeover → board-requested launch, on time", at: "RoonCyber.AI", id: "identities" },
  { n: "~7×", ctx: "fewer peak DB reads after a retry storm", at: "Everpure", id: "rollout" },
];

/** Headline numbers: one before/after bar for the biggest win, then a grid. */
export default function Impact() {
  return (
    <div className="flex flex-col gap-[1lh] pt-[.5lh]">
      <figure>
        <figcaption>
          <span className="hi">5 h+ → ~10 min testbed recovery</span>
          <span className="text-[var(--foreground1)]"> · 9,000+ VM fleet</span>
          <span className="dim"> · Everpure <a href="#case-fleet" className="dim no-underline hover:underline whitespace-nowrap">→ case</a></span>
        </figcaption>
        <div aria-hidden="true" className="mt-[.5lh] grid grid-cols-[7ch_1fr_8ch] gap-x-[1ch]">
          <span className="dim">before</span>
          <span className="impact-bar" style={{ width: "100%" }} />
          <span className="dim">5 h+</span>
          <span className="dim">after</span>
          {/* 10 min / 300 min ≈ 3.3%, floored to one cell so it stays visible */}
          <span className="impact-bar impact-bar-after" style={{ width: "max(3.3%, 1ch)" }} />
          <span className="accent">~10 min</span>
        </div>
      </figure>

      <ul className="grid grid-cols-2 gap-x-[1ch] lg:grid-cols-4">
        {STATS.map((s) => (
          <li key={s.ctx} box-="square" className="impact-cell max-sm:px-[1.5ch] sm:px-[2ch]">
            <strong className={`block leading-[1.2] ${s.n.length > 8 ? "text-[1.2em] sm:text-[1.6em]" : "text-[1.6em]"} text-[var(--foreground0)]`}>{s.n}</strong>
            <span className="block">{s.ctx}</span>
            <span className="block dim">{s.at} <a href={`#case-${s.id}`} className="dim no-underline hover:underline whitespace-nowrap">→ case</a></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
