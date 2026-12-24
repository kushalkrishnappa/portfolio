/* Blueprint plates: halftone-print diagrams of the six case studies, each redrawn from
   src/data/caseStudies.ts. Virtual sheet 400 x 440, one portrait layout for desktop and phone. */
const INK = "#14213d", RED = "#b8321a", PAPER = "#f6f1e6", SOFT = "#4a5470";
const W = 400, H = 440;

type Pt = [number, number];
type TextOpts = { size?: number; c?: string; a?: CanvasTextAlign; b?: number; halo?: boolean };
type Kit = ReturnType<typeof kit>;

function kit(x: CanvasRenderingContext2D, mono: string) {
  const screen = (color: string, gap: number, r: number) => {
    const c = document.createElement("canvas"); c.width = c.height = gap * 4;
    const p = c.getContext("2d")!; p.scale(4, 4); p.fillStyle = color;
    p.beginPath(); p.arc(gap / 2, gap / 2, r, 0, 7); p.fill();
    const pat = x.createPattern(c, "repeat")!; pat.setTransform(new DOMMatrix().scale(0.25)); return pat;
  };
  const light = screen(INK, 4, 0.48), hot = screen(RED, 4, 1.25);
  const dot = (px: number, py: number, r: number, c = INK) => { x.fillStyle = c; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); };
  const text = (s: string, px: number, py: number, { size = 12, c = INK, a = "center", b = 500, halo = true }: TextOpts = {}) => {
    x.font = `${b} ${size}px ${mono}`; x.textAlign = a; x.textBaseline = "middle";
    if (halo) { x.strokeStyle = PAPER; x.lineWidth = 4; x.lineJoin = "round"; x.strokeText(s, px, py); }
    x.fillStyle = c; x.fillText(s, px, py);
  };
  const box = (px: number, py: number, w: number, h: number, title: string, sub?: string, on?: boolean) => {
    x.fillStyle = PAPER; x.fillRect(px, py, w, h);
    x.fillStyle = on ? hot : light; x.fillRect(px, py, w, h);
    x.strokeStyle = on ? RED : INK; x.lineWidth = on ? 2.5 : 1.3; x.strokeRect(px, py, w, h);
    text(title, px + w / 2, py + h / 2 - (sub ? 7 : 0), { size: 12.5, b: 600 });
    if (sub) text(sub, px + w / 2, py + h / 2 + 9, { size: 11.5, c: SOFT });
  };
  const at = (pts: Pt[], f: number): Pt => {
    const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let d = f * len.reduce((a, b) => a + b, 0);
    for (let i = 0; i < len.length; i++) {
      if (d <= len[i]) { const k = len[i] ? d / len[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
      d -= len[i];
    }
    return pts[pts.length - 1];
  };
  /* a dotted run with big dots travelling along it */
  const flow = (pts: Pt[], t: number, { n = 3, speed = 0.45, c = INK, r = 4.2 } = {}) => {
    x.setLineDash([1.5, 5]); x.lineCap = "round"; x.strokeStyle = c; x.lineWidth = 2;
    x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.stroke(); x.setLineDash([]);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) {
      const f = (t * speed + i / n - k * 0.025 + 1) % 1; dot(...at(pts, f), r * (1 - k * 0.28), c);
    }
  };
  /* dimension line with arrowheads and a called-out value */
  const dim = (x0: number, x1: number, y: number, label: string) => {
    x.strokeStyle = RED; x.lineWidth = 1; x.beginPath();
    x.moveTo(x0, y); x.lineTo(x1, y);
    for (const [e, s] of [[x0, 1], [x1, -1]]) { x.moveTo(e, y - 8); x.lineTo(e, y + 8); x.moveTo(e + 7 * s, y - 3.5); x.lineTo(e, y); x.lineTo(e + 7 * s, y + 3.5); }
    x.stroke(); x.font = `600 12px ${mono}`; const lw = x.measureText(label).width + 16; x.fillStyle = PAPER; x.fillRect((x0 + x1 - lw) / 2, y - 9, lw, 18); text(label, (x0 + x1) / 2, y, { c: RED, b: 600, size: 12 });
  };
  return { x, dot, text, box, flow, dim, light, hot };
}

export const PLATES: Record<string, (k: Kit, t: number) => void> = {
  fleet({ box, flow, dot, text, dim }, t) {
    box(12, 14, 112, 40, "testbed fails"); box(146, 14, 108, 40, "inventory DB"); box(276, 14, 112, 40, "RabbitMQ", '"offline" event');
    flow([[124, 34], [146, 34]], t, { n: 1, c: RED }); flow([[254, 34], [276, 34]], t, { n: 1, c: RED });
    flow([[332, 54], [332, 78], [200, 78], [200, 100]], t, { c: RED });
    text("system-raised offlines only", 100, 80, { size: 11.5, c: SOFT });
    box(26, 100, 348, 100, "");
    text("reconciliation controller · Temporal", 200, 117, { b: 600 });
    for (let i = 0; i < 12; i++) {
      const p = (t * 0.35 + i * 0.137) % 1, cx = 56 + i * 26;
      dot(cx, 148, 9, "#d9d3c4"); dot(cx, 148, 9 * Math.min(1, p * 1.3), p > 0.77 ? INK : RED);
    }
    text("one workflow per testbed", 200, 171, { size: 11 }); text("semaphore sized from Consul", 200, 187, { size: 11.5, c: SOFT });
    flow([[200, 200], [200, 222], [104, 222], [104, 248]], t, { n: 2 }); flow([[200, 222], [296, 222], [296, 248]], t + 0.5, { n: 1 });
    box(34, 248, 140, 40, "snapshot restore"); box(226, 248, 140, 40, "full rebuild");
    flow([[104, 288], [104, 312], [200, 312], [200, 334]], t, { n: 2 }); flow([[296, 288], [296, 312], [200, 312]], t + 0.5, { n: 1 });
    box(100, 334, 200, 40, "back in the pool", "9,000+ VMs");
    dim(14, 386, 408, "5 h+  →  ~10 min");
  },
  rollout({ box, flow, dot, text, dim }, t) {
    box(70, 10, 260, 34, "Dominator pushes an image");
    flow([[200, 44], [200, 66]], t, { n: 1 });
    const cols = 24, wave = Math.floor(t * 2.2) % (cols / 3);
    for (let i = 0; i < cols; i++) for (let j = 0; j < 7; j++) {
      const w = Math.floor(i / 3), px = 28 + i * 15, py = 78 + j * 15;
      if (w === wave) dot(px, py, 3 + 3 * Math.abs(Math.sin(t * 7 + j)), RED);
      else dot(px, py, w < wave ? 5.4 : 2.6, INK);
    }
    text("3,000-machine pool · restarts in bounded waves", 200, 190, { size: 11, c: SOFT });
    flow([[110, 202], [110, 244]], t, { n: 2 }); flow([[290, 244], [290, 202]], t, { n: 2, c: RED });
    text("check · request", 118, 222, { size: 10.5, a: "left" }); text("permitted?", 282, 222, { size: 10.5, a: "right", c: RED });
    box(40, 244, 320, 56, "disruption manager", "overloaded? shed: 503 + Retry-After", t % 6 > 4.6);
    flow([[80, 300], [70, 326]], t, { n: 1 }); flow([[200, 300], [200, 326]], t + 0.3, { n: 1 }); flow([[320, 300], [330, 326]], t + 0.6, { n: 1 });
    box(8, 326, 122, 46, "tests running?", "wait for them"); box(139, 326, 122, 46, "group budget", "N at a time"); box(270, 326, 122, 46, "read cache", "~7× fewer");
    dim(14, 386, 408, "never all at once");
  },
  alerts({ box, flow, dot, text, dim }, t) {
    box(8, 14, 82, 38, "findings"); box(108, 14, 62, 38, "SQS"); box(188, 14, 96, 38, "consumer"); box(302, 14, 90, 38, "Postgres");
    flow([[90, 33], [108, 33]], t, { n: 1 }); flow([[170, 33], [188, 33]], t, { n: 1 }); flow([[284, 33], [302, 33]], t, { n: 1 });
    flow([[347, 52], [347, 74], [200, 74], [200, 96]], t);
    text("every 60 s, per tenant", 190, 62, { size: 11.5, c: SOFT });
    box(30, 96, 340, 190, "");
    text("sweep · one transaction per tenant", 200, 114, { b: 600 });
    const step = Math.floor(t * 1.1) % 3;
    ["1  lock the tenant row", "2  sync the dedup tracker", "3  notify + raise watermark"].forEach((s, i) => box(48, 130 + i * 42, 304, 34, s, "", i === step));
    text("overflow waits for the next tick, never drops", 200, 269, { size: 11.5, c: SOFT });
    // a retried delivery: absorbed at the dedup step
    const p = (t * 0.4) % 1;
    if (p < 0.6) dot(392 - p / 0.6 * 40, 189, 6, RED); else text("dup absorbed", 312, 189, { size: 10.5, c: RED, b: 600 });
    flow([[200, 286], [200, 302], [85, 302], [85, 318]], t, { n: 2 });
    box(40, 318, 90, 38, "feed"); box(160, 318, 80, 38, "API"); box(270, 318, 90, 38, "bell", "React", t % 2 < 0.5);
    flow([[130, 337], [160, 337]], t, { n: 1 }); flow([[240, 337], [270, 337]], t, { n: 1 });
    dim(14, 386, 408, "0 dupes, 0 drops");
  },
  identities({ box, flow, text, dim }, t) {
    box(8, 14, 164, 44, "AWS IAM", "roles · RoleLastUsed"); box(228, 14, 164, 44, "hydrator (Go)", "scan");
    flow([[172, 36], [228, 36]], t);
    flow([[310, 58], [310, 96]], t, { n: 2 }); flow([[264, 58], [264, 72], [60, 72], [60, 100]], t, { n: 3 });
    const names = ["identity", "policy", "statement", "actions", "privilege"], k = Math.floor(t * 1.6) % 7;
    text("Neo4j path query", 74, 86, { size: 11, b: 600, a: "left" });
    names.forEach((s, i) => {
      const px = 14 + i * 14, py = 100 + i * 58;
      if (i < 4) flow([[px + 20, py + 34], [px + 20, py + 75], [px + 30, py + 75]], t, { n: k > i ? 1 : 0, c: k > i ? RED : INK, speed: 1.2 });
      box(px + (i ? 14 : 0), py, 124, 34, s, "", i <= k);
    });
    box(228, 96, 164, 56, "Postgres", "owner, from primary");
    flow([[310, 152], [310, 196]], t, { n: 1 });
    box(228, 196, 164, 44, "last used", "→ dormant?", t % 3 < 1);
    flow([[310, 240], [310, 274]], t, { n: 1 }); box(228, 274, 164, 36, "workload");
    flow([[310, 310], [310, 340]], t, { n: 1 }); box(228, 340, 164, 36, "application");
    dim(14, 386, 418, "3 weeks to launch");
  },
  auth({ box, flow, text, dim }, t) {
    const cycle = Math.floor(t / 2.4) % 3, bad = cycle === 2, p = (t / 2.4) % 1;
    box(20, 12, 100, 36, "client"); flow([[120, 30], [200, 30], [200, 70]], t, { n: 2, c: bad ? RED : INK });
    text("X-API-Key", 240, 30, { size: 11 });
    box(26, 70, 348, 210, "");
    text("auth middleware", 200, 88, { b: 600 });
    const lit = Math.floor(p * 5);
    [["1  prefix + format check", "before any DB work"], ["2  SHA-256 → cache", "miss → Postgres primary"], ["3  tenant = key's tenant", "never the URL"], ["4  SET tenant per txn", "row-level security"]]
      .forEach(([a, b], i) => box(42, 102 + i * 43, 316, 37, a, b, i === (bad ? Math.min(lit, 1) : lit)));
    flow([[120, 280], [120, 350]], t, { n: bad ? 0 : 3 });
    box(50, 350, 140, 36, "handler (scoped)", "", !bad && p > 0.8);
    flow([[42, 165], [14, 165], [14, 48], [40, 48]], t, { n: bad ? 2 : 0, c: RED });
    if (bad) text("bad key → one opaque 401", 200, 300, { c: RED, b: 600 });
    box(262, 350, 124, 36, "revoke → pub/sub", "", cycle === 1);
    flow([[324, 350], [324, 280]], t, { n: 2, c: RED }); text("evict", 334, 318, { size: 11, c: RED, a: "left" });
    dim(14, 386, 418, "revoked: 5 min → seconds");
  },
  harness({ x, box, flow, text, dim }, t) {
    const names = ["research", "tech spec", "ticketing", "impl plan", "orchestrator", "implementation", "screenshots", "compliance"];
    const T = 1.3, i = Math.floor(t / T) % 9, p = (t / T) % 1;
    box(20, 6, 180, 28, "PRD");
    names.forEach((s, k) => {
      const y = 44 + k * 38;
      box(20, y, 180, 29, `${k + 1}  ${s}`, "", k === i);
      const ok = k < i || (k === i && p > 0.6);
      x.save(); x.translate(226, y + 14.5); x.rotate(Math.PI / 4); x.fillStyle = ok ? INK : PAPER; x.strokeStyle = k === i && !ok ? RED : INK; x.lineWidth = 2;
      const r = k === i ? 8 + 2 * Math.sin(t * 9) : 7; x.fillRect(-r, -r, 2 * r, 2 * r); x.strokeRect(-r, -r, 2 * r, 2 * r); x.restore();
    });
    text("human gate", 212, 22, { size: 10.5, c: SOFT, a: "left" });
    box(266, 130, 126, 64, "drift + spec", "fidelity checks");
    flow([[238, 148], [266, 148]], t, { n: 1, speed: 1 });
    flow([[329, 194], [329, 232], [252, 232], [252, 178], [266, 178]], t, { c: RED });
    text("auto-revise loop", 320, 250, { size: 11, c: RED });
    flow([[110, 339], [110, 366]], t, { n: 1 });
    box(20, 366, 180, 30, "PR → a human merges", "", i === 8);
    dim(14, 386, 420, "9 of 12 engineers adopted it");
  },
};

/* Plays a plate on a <canvas>: only while on screen; a single still frame when stopped.
   Call the result again when `still()` changes; `.stop()` tears it down. */
export function playPlate(canvas: HTMLCanvasElement, id: string, still: () => boolean) {
  // --mono names whatever the site actually loaded for IBM Plex Mono
  const mono = getComputedStyle(document.documentElement).getPropertyValue("--mono").trim() || '"IBM Plex Mono", ui-monospace, monospace';
  const ctx = canvas.getContext("2d")!, k = kit(ctx, mono);
  let raf = 0, on = false, last = 0, T = 3.1, drawn = false, was: boolean | undefined;
  const render = () => {
    const w = canvas.clientWidth, s = (w / W) * Math.min(2, devicePixelRatio || 1);
    if (!w) return;
    if (canvas.width !== Math.round(W * s)) { canvas.width = Math.round(W * s); canvas.height = Math.round(H * s); }
    ctx.setTransform(s, 0, 0, s, 0, 0); ctx.clearRect(0, 0, W, H);
    PLATES[id](k, T);
    drawn = true;
  };
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 32) return;
    T += last ? Math.min(0.1, (now - last) / 1000) : 0; last = now; render();
  };
  const run = () => {
    const animating = on && !still();
    if (animating === was && drawn) return; // resizes redraw through the ResizeObserver
    was = animating; cancelAnimationFrame(raf); last = 0;
    if (animating) raf = requestAnimationFrame(loop); else render();
  };
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; run(); }, { rootMargin: "100px" });
  io.observe(canvas);
  const ro = new ResizeObserver(render);
  ro.observe(canvas);
  document.fonts.ready.then(render);
  return Object.assign(run, { stop: () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); } });
}
