/* Fleet reconciler, "dots": a calm status board on one canvas. Rules live in ./fleetSim. */
import { GW, GH, N, ROUND, OK, DOWN, HELD, WAIT, FIX, seeded, createState, availability, dispatch, step, resultLines, type State } from "./fleetSim";

const TAU = Math.PI * 2;
// no colour names: dot and ring colours follow the theme
const HINT = ["Fix big dots.", "Rings are an engineer's."];

/** Mounts onto a host holding a <canvas> and a [role=status] node; returns the teardown. */
export function mountGame(el: HTMLElement) {
  const cv = el.querySelector("canvas")!, g = cv.getContext("2d")!, live = el.querySelector("[role=status]")!;
  // theme tokens are var()/color-mix() chains; a probe's computed `color` gives the canvas a concrete value
  const probe = el.appendChild(document.createElement("span"));
  probe.hidden = true;
  const color = (v: string) => { probe.style.color = v; return getComputedStyle(probe).color; };
  let PAPER = "", INK = "", RED = "", SOFT = "", FONT = "monospace", ready = false;
  const readTheme = () => {
    PAPER = color("var(--background0)"); INK = color("var(--foreground0)"); RED = color("var(--accent)");
    SOFT = color("var(--dim, var(--foreground2))"); FONT = getComputedStyle(el).fontFamily;
  };
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(pointer: coarse)").matches;
  let s: State, mode: "demo" | "still" | "play" | "over", cur = 44, idle = 0, overT = 0, clock = 0, vis = true, last = 0, raf = 0;
  let W = 0, H = 0, box = { x: 0, y: 0, c: 1 }, fx: { at: number; wrong?: boolean }[] = [];

  const text = (str: string, x: number, y: number, size: number, color = INK, align: CanvasTextAlign = "left", weight = 500, track = 0, max?: number) => {
    g.font = `${weight} ${size}px ${FONT}`;
    g.letterSpacing = track * size + "px";
    g.fillStyle = color; g.textAlign = align; g.textBaseline = "top";
    g.fillText(str, x, y, max);
    g.letterSpacing = "0px";
  };
  const circle = (x: number, y: number, r: number, color: string, width?: number, dash?: number[] | null, from = 0, to = TAU) => {
    g.beginPath(); g.arc(x, y, r, from, to);
    if (!width) { g.fillStyle = color; return g.fill(); }
    g.setLineDash(dash || []); g.strokeStyle = color; g.lineWidth = width; g.stroke(); g.setLineDash([]);
  };
  const panel = (x: number, y: number, w: number, h: number, fill: string) => {
    g.fillStyle = INK; g.fillRect(x + 4, y + 4, w, h);
    g.fillStyle = fill; g.fillRect(x, y, w, h);
    g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(x, y, w, h);
  };
  const pill = (cx: number, cy: number, label: string) => {
    g.font = `600 15px ${FONT}`;
    const w = g.measureText(label).width + 36, h = 40;
    panel(cx - w / 2, cy - h / 2, w, h, RED);
    text(label, cx, cy - 8, 15, PAPER, "center", 600);
  };

  function dot(i: number, x: number, y: number, c: number) {
    const state = s.cell[i], f = fx[i], age = f ? clock - f.at : 1, w = Math.max(1.5, c * 0.06);
    if (state === OK) {
      if (f?.wrong && age < 0.25) return circle(x + Math.sin(age * 75) * c * 0.1, y, c * 0.3, RED, w * 1.6);
      return circle(x, y, c * 0.19 * (f && !f.wrong && age < 0.22 ? 1.4 - 0.4 * age / 0.22 : 1), INK);
    }
    if (state === DOWN) {
      if (!rm) {
        const p = (clock / 1.4 + i * 0.13) % 1;
        g.globalAlpha *= 0.5 * (1 - p); circle(x, y, c * (0.31 + 0.34 * p), RED, w); g.globalAlpha /= 0.5 * (1 - p);
      }
      return circle(x, y, c * 0.31, RED);
    }
    if (state === HELD) { circle(x, y, c * 0.275, INK, w); return circle(x, y, c * 0.07, INK); }
    if (state === WAIT) return circle(x, y, c * 0.28, RED, w, [c * 0.14, c * 0.12]);
    const sl = s.slots.find(v => v.i === i);
    circle(x, y, c * 0.28, RED, w);
    if (sl) circle(x, y, c * 0.28, INK, w * 2, null, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - sl.left / sl.total));
  }

  function render() {
    el.classList.toggle("play", mode === "play");
    if (!ready || !W || !H) return;
    g.clearRect(0, 0, W, H);
    const pad = W * 0.06, u = Math.min(1.2, W / 520), big = Math.max(30, 44 * u), small = W < 420 ? 11 : 12, hs = W < 420 ? 12 : 13;
    const head = small + 16 * u + big + 4 + small + 14 * u, foot = 12 * u + 14 + 10 * u;
    g.font = `500 ${hs}px ${FONT}`;
    const hint = [HINT.join(" ")];
    const fit = (b: number) => g.measureText(hint[0]).width <= b ? hint : HINT.flatMap(part => {
      const out = [""];
      for (const word of part.split(" ")) {
        const last = out[out.length - 1], next = (last + " " + word).trim();
        if (last && g.measureText(next).width > b) out.push(word); else out[out.length - 1] = next;
      }
      return out;
    });
    const room = H - 2 * pad - head - foot;
    let B = Math.max(10, Math.min(W - 2 * pad, room - hs * 1.4)), lines = fit(B);
    B = Math.max(10, Math.min(W - 2 * pad, room - lines.length * hs * 1.4)); lines = fit(B);
    const x0 = (W - B) / 2, x1 = x0 + B, c = B / GW;
    let y = Math.max(pad / 2, (H - head - B - foot - lines.length * hs * 1.4) / 2);
    const over = mode === "over";

    text("FLEET RECONCILER", x0, y, small, SOFT, "left", 600, 0.14);
    text("SIMULATION", x1, y, small, RED, "right", 600, 0.14);
    y += small + 16 * u;
    g.globalAlpha = over ? 0.15 : 1; // the live figure would compete with the card's round average
    const a = availability(s) * 100;
    text(a.toFixed(1) + "%", x0, y, big, a < 95 ? RED : INK, "left", 600);
    text(Math.max(0, Math.ceil(ROUND - s.t)) + "s", x1, y, big, INK, "right", 600);
    text("availability", x0, y + big + 4, small, SOFT);
    text("left", x1, y + big + 4, small, SOFT, "right");
    y += big + 4 + small + 14 * u;

    box = { x: x0, y, c };
    for (let i = 0; i < N; i++) dot(i, x0 + (i % GW + 0.5) * c, y + (Math.floor(i / GW) + 0.5) * c, c);
    if (mode === "play") { g.strokeStyle = INK; g.lineWidth = 1; g.strokeRect(x0 + (cur % GW) * c + 1, y + Math.floor(cur / GW) * c + 1, c - 2, c - 2); }

    let fy = y + B + 12 * u;
    text("workers", x0, fy, small, SOFT);
    for (let k = 0; k < s.cap; k++) {
      const px = x0 + small * 0.6 * 7 + 16 + k * 15;
      if (k < s.slots.length) circle(px, fy + small / 2, 5, INK); else circle(px, fy + small / 2, 4.5, INK, 1.2);
    }
    fy += 14 + 10 * u;
    if (!over) lines.forEach((l, k) => text(l, x0, fy + k * hs * 1.4, hs, SOFT, "left", 500, 0, B));
    g.globalAlpha = 1;

    const cx = W / 2;
    if (mode === "demo" || mode === "still") pill(cx, y + B / 2, "▶\uFE0E Play" + (touch || mode === "still" ? "" : "  (Enter)"));
    if (over) {
      const cw = B * 0.96, ch = Math.min(B * 0.96, 270), top = y + (B - ch) / 2, k = ch / 270, fs = Math.min(13, cw / 23), max = cw - 16;
      panel(cx - cw / 2, top, cw, ch, PAPER);
      const n = s.undone;
      text("YOUR AVAILABILITY", cx, top + 18 * k, small, SOFT, "center", 600, 0.14, max);
      text((100 * s.availSum / s.t).toFixed(1) + "%", cx, top + 42 * k, 56 * k, INK, "center", 600);
      text("engineer offlines undone: " + n, cx, top + 112 * k, fs, n ? RED : SOFT, "center", 500, 0, max);
      g.fillStyle = INK; g.fillRect(cx - cw * 0.3, top + 138 * k, cw * 0.6, 1);
      text("The real controller:", cx, top + 152 * k, fs, INK, "center", 600, 0, max);
      text("above 95%, recovery 5 h+ → ~10 min", cx, top + 174 * k, fs, INK, "center", 500, 0, max);
      pill(cx, top + ch - 36 * k - 2, "Play again");
    }
  }

  const toDemo = () => {
    s = createState(rm ? seeded() : Math.random); mode = rm ? "still" : "demo"; fx = [];
    if (rm) for (let k = 0; k < 250; k++) step(s, 0.1, true); // a mid-round frame
    render();
  };
  const start = () => {
    if (mode === "over" && overT > 7.3) return; // a last-second repair must not skip the result
    s = createState(); mode = "play"; idle = 0; fx = []; live.textContent = ""; render();
  };
  const repairCell = (i: number) => {
    if (dispatch(s, i) === "undo" && !rm) fx[i] = { at: clock, wrong: true };
    render();
  };
  const advance = (dt: number, auto: boolean) => {
    const before = s.cell.slice();
    step(s, dt, auto);
    if (!rm) s.cell.forEach((v, i) => { if (v === OK && before[i] === FIX) fx[i] = { at: clock }; });
  };

  function tick(dt: number) {
    clock += dt;
    if (mode === "demo") { advance(dt, true); if (s.t >= ROUND) { s = createState(); fx = []; } }
    else if (mode === "play") {
      advance(dt, false);
      if ((idle += dt) > 20) return toDemo();
      if (s.t >= ROUND) { live.textContent = resultLines(s).long; mode = "over"; overT = 8; }
    } else if (mode === "over" && (overT -= dt) <= 0) return toDemo();
    render();
  }
  function loop(now: number) {
    raf = requestAnimationFrame(loop);
    if (now - last < 40) return; // ~25 fps
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (mode !== "still" && vis && !document.hidden) tick(dt);
  }

  const events = new AbortController();
  const on = <K extends keyof HTMLElementEventMap>(type: K, fn: (e: HTMLElementEventMap[K]) => void) =>
    el.addEventListener(type, fn, { signal: events.signal });

  on("click", () => {
    idle = 0;
    if (mode !== "play") start();
  });
  // mouse repairs on pointerdown; touch waits for pointerup, so a scroll swipe (pointercancel) repairs nothing
  const repair = (e: PointerEvent) => {
    if (mode !== "play" || e.button) return;
    const r = cv.getBoundingClientRect();
    const x = Math.floor((e.clientX - r.left - box.x) / box.c), y = Math.floor((e.clientY - r.top - box.y) / box.c);
    if (x < 0 || y < 0 || x >= GW || y >= GH) return;
    e.preventDefault(); el.focus({ preventScroll: true });
    idle = 0; cur = y * GW + x; repairCell(cur);
  };
  on("pointerdown", e => { if (e.pointerType === "touch") el.setPointerCapture(e.pointerId); else repair(e); });
  on("pointerup", e => { if (e.pointerType === "touch") repair(e); });
  on("keydown", e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    const k = e.key, mv = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -GW, ArrowDown: GW } as Record<string, number>)[k];
    if (mode !== "play") { if (k === "Enter") { e.preventDefault(); start(); } return; } // other keys still scroll the page
    if (!mv && k !== "Enter" && k !== " " && k !== "Escape") return;
    e.preventDefault(); idle = 0;
    if (k === "Escape") return toDemo();
    const n = cur + (mv || 0);
    if (!mv) return repairCell(cur);
    if (n >= 0 && n < N && (Math.abs(mv) > 1 || Math.floor(n / GW) === Math.floor(cur / GW))) cur = n;
    render();
  });
  const resize = () => {
    const dpr = devicePixelRatio || 1;
    W = el.clientWidth; H = el.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  };
  const ro = new ResizeObserver(resize);
  // a DPR change (zoom, another monitor) need not change the CSS size; the query only matches one DPR, so re-arm
  const watchDpr = () => matchMedia(`(resolution: ${devicePixelRatio}dppx)`)
    .addEventListener("change", () => { watchDpr(); resize(); }, { once: true, signal: events.signal });
  const io = new IntersectionObserver(([en]) => { vis = en.isIntersecting; });
  const mo = new MutationObserver(() => { readTheme(); render(); });
  readTheme(); toDemo(); ro.observe(el); io.observe(el); watchDpr();
  mo.observe(document.documentElement, { attributeFilter: ["data-webtui-theme"] });
  raf = requestAnimationFrame(loop);
  Promise.all([500, 600].map(w => document.fonts.load(`${w} 16px ${FONT}`)))
    .then(() => document.fonts.ready)
    .finally(() => { ready = true; render(); });

  return () => {
    cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect(); events.abort(); probe.remove();
  };
}
