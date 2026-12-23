import "./Impact.css";

// Figures from the Dec 2026 résumé. Context lines stay ≤45 chars.
const STATS = [
  { n: "9 of 12", ctx: "engineers adopted the agentic dev harness", at: "RoonCyber.AI" },
  { n: "0", ctx: "duplicate or dropped alerts across tenants", at: "RoonCyber.AI" },
  { n: "13 PRs", ctx: "in 3 weeks to land a board-requested launch", at: "RoonCyber.AI" },
  { n: "~7×", ctx: "fewer peak DB reads after a retry storm", at: "Everpure" },
];

/** Headline numbers: one before/after bar for the biggest win, then a grid. */
export default function Impact() {
  return (
    <div className="flex flex-col gap-[1lh] pt-[.5lh]">
      <figure>
        <figcaption>
          {/* The hero already says the numbers; here the bar ends carry them, so screen readers get them once. */}
          <span className="sr-only">5 h+ to ~10 min: </span>
          <span className="hi">testbed recovery time</span>
          <span className="text-[var(--foreground1)]"> · 9,000+ VM fleet</span>
          <span className="dim"> · Everpure</span>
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
            <strong className="block text-[1.6em] leading-[1.2] text-[var(--foreground0)]">{s.n}</strong>
            <span className="block">{s.ctx}</span>
            <span className="block dim">{s.at}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
