"use client";
import { useEffect, useState } from "react";

/** Off switch for the single-key shortcuts (WCAG 2.1.4: speech input can fire them by accident).
 *  StatusBar's key handler reads <html data-keys>, so the choice applies at once and per browser. */
export default function KeysToggle() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    try { if (localStorage.getItem("keys") === "off") { setOn(false); document.documentElement.dataset.keys = "off"; } } catch {}
  }, []);
  const flip = () => {
    const next = !on;
    setOn(next);
    if (next) delete document.documentElement.dataset.keys;
    else document.documentElement.dataset.keys = "off";
    try { localStorage.setItem("keys", next ? "on" : "off"); } catch {}
  };
  return (
    <button type="button" aria-pressed={on} onClick={flip}
      className="h-auto p-0 forced-colors:px-[.5ch] bg-transparent text-[var(--dim)] font-normal hover:text-[var(--foreground0)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--accent)]">
      {/* the word follows <html data-keys> (set pre-paint by the layout gate), so a saved off shows from first paint */}
      keys<span aria-hidden="true">: <span className="text-[var(--foreground0)]"><span className="in-data-[keys=off]:hidden">on</span><span className="hidden in-data-[keys=off]:inline">off</span></span></span>
    </button>
  );
}
