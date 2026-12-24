import { describe, expect, it } from "vitest";
import { DOWN, HELD, WAIT, createState, dispatch, seeded, step } from "./fleetSim";

describe("fleetSim", () => {
  it("auto controller restores testbeds and never touches engineer offlines", () => {
    const s = createState(seeded(3));
    for (let k = 0; k < 450; k++) step(s, 0.1, true);
    expect(s.undone).toBe(0);
    expect(s.restored).toBeGreaterThan(20);
    expect(s.availSum / s.t).toBeGreaterThan(0.8);
    expect(s.availSum / s.t).toBeLessThanOrEqual(1);
  });

  it("dispatch: undoing an engineer's offline counts, a failed testbed queues", () => {
    const s = createState(seeded(3));
    s.cell[0] = HELD;
    expect(dispatch(s, 0)).toBe("undo");
    expect(s.undone).toBe(1);
    s.cell[1] = DOWN;
    expect(dispatch(s, 1)).toBe("ok");
    expect(s.cell[1]).toBe(WAIT);
  });
});
