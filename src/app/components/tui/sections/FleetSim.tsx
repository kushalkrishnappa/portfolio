"use client";

import { useEffect, useRef, useState } from "react";

// Cell states: 0 healthy, 1 failed, 2 restoring (snapshot), 3 restoring (rebuild), 4 operator-offline.
// every glyph must exist in the self-hosted JetBrains Mono subset, or a fallback font breaks the grid
const GLYPH = ["·", "✗", "◌", "◎", "○"];
const COLOR = ["var(--dim)", "var(--warn)", "var(--accent)", "var(--accent)", "var(--dim)"];
// the ticker keys each count to its glyph, so the grid needs no separate legend
const G = ({ s }: { s: number }) => <span aria-hidden="true" style={{ color: COLOR[s] }}>{GLYPH[s]} </span>;
const ROWS = 2;
const MAX_COLS = 48;
const TICK = 150;

type Frame = { rows: string[]; fail: number; snap: number; rebuild: number; human: number };

// Deterministic so SSR, hydration and reduced-motion all agree; no Math.random before useEffect.
const hash = (i: number) => {
  let h = Math.imul(i + 1, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  return ((h ^ (h >>> 13)) >>> 0) % 100;
};

function staticCells(n: number) {
  return Uint8Array.from({ length: n }, (_, i) => {
    const h = hash(i);
    return h < 4 ? 1 : h < 7 ? 2 : h < 8 ? 3 : h === 99 && i % 5 === 0 ? 4 : 0;
  });
}

function snapshot(c: Uint8Array, cols: number): Frame {
  const n = [0, 0, 0, 0, 0];
  const rows: string[] = [];
  for (let r = 0; r < ROWS; r++) {
    let s = "";
    for (let x = 0; x < cols; x++) { const v = c[r * cols + x]; n[v]++; s += v; }
    rows.push(s);
  }
  return { rows, fail: n[1], snap: n[2], rebuild: n[3], human: n[4] };
}

/** Looping toy of the reconciler: testbeds fail, get restored or rebuilt, and operator-offlines are left alone. */
export default function FleetSim() {
  const [cols, setCols] = useState(MAX_COLS);
  const [frame, setFrame] = useState(() => snapshot(staticCells(MAX_COLS * ROWS), MAX_COLS));
  const box = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLSpanElement>(null);

  // Fit the glyph grid to the pane (cell + gap = 2ch) so phones never scroll sideways; height is fixed at ROWS.
  useEffect(() => {
    const el = box.current, p = probe.current;
    if (!el || !p) return;
    const fit = () => {
      const ch = p.getBoundingClientRect().width / 10 || 1;
      setCols(Math.max(8, Math.min(MAX_COLS, Math.floor(el.clientWidth / ch / 2))));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const total = cols * ROWS;
    const cells = staticCells(total);
    const left = new Int16Array(total);
    setFrame(snapshot(cells, cols));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false, timer: ReturnType<typeof setInterval> | undefined, nextFail = 0, tick = 0;
    const pick = (want: number) => {
      const idx: number[] = [];
      cells.forEach((v, i) => v === want && idx.push(i));
      return idx.length ? idx[Math.floor(Math.random() * idx.length)] : -1;
    };
    const step = () => {
      tick++;
      for (let i = 0; i < total; i++) {
        if (cells[i] >= 2 && --left[i] <= 0) cells[i] = 0;
      }
      if (tick * TICK >= nextFail) {
        nextFail = tick * TICK + 600 + Math.random() * 300;
        const i = pick(0);
        if (i >= 0) {
          // Rarely a human takes a bed offline on purpose; the reconciler must never touch it.
          const human = Math.random() < 0.05 && cells.filter((v) => v === 4).length < 2;
          cells[i] = human ? 4 : 1;
          if (human) left[i] = 40 + Math.floor(Math.random() * 20);
        }
      }
      // Reconciler: oldest-index failed cell first, at most 3 in flight.
      if (cells.filter((v) => v === 2 || v === 3).length < 3 && tick % 2 === 0) {
        const i = cells.indexOf(1);
        if (i >= 0) {
          const rebuild = Math.random() < 0.3;
          cells[i] = rebuild ? 3 : 2;
          left[i] = rebuild ? 16 + Math.floor(Math.random() * 8) : 4 + Math.floor(Math.random() * 3);
        }
      }
      setFrame(snapshot(cells, cols));
    };
    const sync = () => {
      const run = visible && !document.hidden;
      if (run && !timer) timer = setInterval(step, TICK);
      if (!run && timer) { clearInterval(timer); timer = undefined; }
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    io.observe(box.current!);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      if (timer) clearInterval(timer);
    };
  }, [cols]);

  return (
    <div ref={box} className="fleet-sim relative overflow-hidden">
      <span ref={probe} aria-hidden="true" className="invisible absolute whitespace-pre">0000000000</span>
      <p className="sr-only">Simulation: failed testbeds are detected and restored automatically by the reconciler.</p>
      <div aria-hidden="true">
        {frame.rows.map((row, r) => (
          <div key={r} className="whitespace-pre leading-[1.3]">
            {Array.from(row, (c, x) => (
              <span key={x} style={{ color: COLOR[+c] }}>{GLYPH[+c]} </span>
            ))}
          </div>
        ))}
        <p className="mt-[.5lh] min-h-[2lh]">
          <span className="dim">sim · </span>
          {/* each count trails its separator, so a wrap never starts a line with "·" */}
          <span className="dim"><span className="whitespace-nowrap"><G s={2} />{frame.snap} restoring ·</span> <span className="whitespace-nowrap"><G s={3} />{frame.rebuild} rebuilding ·</span> <span className="whitespace-nowrap"><G s={4} />{frame.human} waiting on a human</span></span>
        </p>
      </div>
    </div>
  );
}
