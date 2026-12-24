/* Fleet reconciler rules: a playable simulation of the fleet reconciliation controller. Pure state, no DOM. */
export const GW = 10, GH = 10, N = GW * GH, ROUND = 45;
export const OK = 0, DOWN = 1, HELD = 2, WAIT = 3, FIX = 4;
export const id = (i: number) => "tb-" + String(i + 1).padStart(3, "0");
export const seeded = (a = 7) => (): number => ((a = (a * 1103515245 + 12345) >>> 0) / 2 ** 32);

export type Route = "snapshot" | "rebuild";
export type Slot = { i: number; kind: Route; left: number; total: number; done?: boolean };
export type State = {
  rand: () => number; t: number; cell: number[]; timer: number[]; cap: number; slots: Slot[]; queue: number[];
  route: Route[]; restored: number; undone: number; availSum: number; nextFail: number; nextHold: number;
  events: number; log: string[];
};

export function createState(rand: () => number = Math.random): State {
  return { rand, t: 0, cell: new Array(N).fill(OK), timer: new Array(N).fill(0), cap: 4, slots: [], queue: [], route: [],
    restored: 0, undone: 0, availSum: 0, nextFail: 1, nextHold: 2, events: 0, log: ["", "controller up · listening on RabbitMQ"] };
}
const say = (s: State, m: string) => { s.log.push(m); s.log.shift(); };
const pickOk = (s: State) => { for (let k = 0; k < 60; k++) { const i = Math.floor(s.rand() * N); if (s.cell[i] === OK) return i; } return -1; };
function fail(s: State) { const i = pickOk(s); if (i >= 0) { s.cell[i] = DOWN; s.timer[i] = 0; say(s, `▸ offline ${id(i)} · system-raised`); } }

// share of testbeds usable right now; engineer-held ones are in use, not broken, so they leave the base
export function availability(s: State) {
  let held = 0, bad = 0;
  for (const c of s.cell) if (c === HELD) held++; else if (c !== OK) bad++;
  return (N - held - bad) / (N - held);
}

// one workflow per testbed: a click (or the auto controller) starts it; it is routed once, then waits under the concurrency limit
export function dispatch(s: State, i: number): "ok" | "undo" | "" {
  if (s.cell[i] === DOWN) {
    s.route[i] = s.rand() < 0.25 ? "rebuild" : "snapshot"; // the share routed to rebuild is a sim choice
    s.cell[i] = WAIT; s.queue.push(i); say(s, `workflow started · ${id(i)} → ${s.route[i]}`); return "ok";
  }
  if (s.cell[i] === HELD) { s.cell[i] = OK; s.undone++; say(s, `✗ undid an engineer's offline: ${id(i)}`); return "undo"; }
  return "";
}

export function step(s: State, dt: number, auto: boolean) {
  s.t += dt;
  const gap = (rate: number) => -Math.log(1 - s.rand()) / rate;
  for (s.nextFail -= dt; s.nextFail <= 0; s.nextFail += gap(1)) fail(s);
  for (s.nextHold -= dt; s.nextHold <= 0; s.nextHold += gap(0.18)) {
    const i = pickOk(s);
    if (i >= 0) { s.cell[i] = HELD; s.timer[i] = 5 + s.rand() * 5; say(s, `▸ offline ${id(i)} · set by an engineer`); }
  }
  if (s.events === 0 && s.t >= 18) { s.events = 1; s.cap = 6; say(s, "Consul: concurrency limit 4 → 6"); }
  if (s.events === 1 && s.t >= 30) { s.events = 2; for (let k = 0; k < 6; k++) fail(s); say(s, "▸ burst: 6 testbeds offline at once"); }
  for (let i = 0; i < N; i++) {
    if (s.cell[i] === HELD && (s.timer[i] -= dt) <= 0) s.cell[i] = OK;
    if (s.cell[i] === DOWN && (s.timer[i] += dt) > 1.2 && auto) dispatch(s, i); // auto never touches HELD; the delay keeps red visible in the demo
  }
  for (const sl of s.slots) if ((sl.left -= dt) <= 0) { s.cell[sl.i] = OK; s.restored++; sl.done = true; say(s, `${id(sl.i)} back in the pool`); }
  s.slots = s.slots.filter(x => !x.done);
  while (s.slots.length < s.cap && s.queue.length) {
    const i = s.queue.shift()!, kind = s.route[i], total = kind === "rebuild" ? 5 : 1.5;
    s.cell[i] = FIX; s.slots.push({ i, kind, left: total, total });
  }
  s.availSum += availability(s) * dt;
}

export const resultLines = (s: State) => {
  const a = (100 * s.availSum / s.t).toFixed(1), e = s.undone === 1 ? "offline" : "offlines";
  return { short: [`sim: ${a}% avail · ${s.undone} E undone`, "real: above 95%, 5 h+ → ~10 min"],
    long: `Simulation over. Your average availability was ${a}% and you undid ${s.undone} engineer ${e}. ` +
      "The real controller raised testbed availability above 95% and cut recovery from 5+ hours to about 10 minutes." };
};

