"use client";

import { useEffect, useRef } from "react";
import { mountGame } from "@/lib/fleetGame";

/** The hero mini-game. The description is server-rendered; the canvas is drawn after mount. */
export default function FleetGame() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => mountGame(host.current!), []);

  return (
    <div ref={host} className="fleet-game" tabIndex={0} role="application"
      aria-label="Fleet reconciliation mini-game, a simulation" aria-describedby="fleet-game-desc">
      <canvas aria-hidden="true" />
      <p className="sr-only" id="fleet-game-desc">
        A simulation of the fleet reconciliation controller built at Everpure (Pure Storage). The board is a grid of
        testbeds shown as dots. A large highlighted dot is a failed testbed: repair it. A ring around a small dot is a testbed an
        engineer took offline: leave it alone. The controller starts one Temporal workflow per failed testbed, from an
        offline event on RabbitMQ, under a concurrency limit read live from Consul, and routes each failure to a snapshot
        restore or a full rebuild (in this simulation the route is picked at random). It plays itself until you take
        over. Keys: Enter takes over, then arrow keys move, Enter or Space repairs the selected testbed, Escape returns
        to the demo.
      </p>
      <p className="sr-only" role="status" aria-live="polite" />
    </div>
  );
}
