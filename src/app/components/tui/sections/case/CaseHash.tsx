"use client";
import { useEffect } from "react";

/** Deep links: `/#case-<id>` selects/opens that case; picking one rewrites the hash. No-JS keeps case 1. */
export default function CaseHash() {
  useEffect(() => {
    const desk = window.matchMedia("(min-width: 64rem)");
    const details = () => document.querySelectorAll<HTMLDetailsElement>(".cs-d");
    // desktop always shows content; ::details-content covers new browsers, this covers the rest
    const sync = () => { if (desk.matches) details().forEach((d) => (d.open = true)); };
    const go = () => {
      const id = location.hash.slice(1);
      if (!id.startsWith("case-")) return;
      const a = document.getElementById(id);
      if (!a?.matches(".cs-panel")) return;
      const r = document.getElementById("cs-" + a.id.slice(5)) as HTMLInputElement | null;
      if (r) r.checked = true;
      const d = a.querySelector("details");
      // phones: a deep link opens only its case, so the accordion doesn't keep growing
      if (d) details().forEach((x) => (x.open = x === d || desk.matches));
      // desktop: keep the pane title and the case list in view; phones: land on the case itself
      (desk.matches ? document.getElementById("projects") : a)?.scrollIntoView({ block: "start" });
    };
    const pick = (e: Event) => {
      const t = e.target as HTMLInputElement;
      if (t.name !== "case" || !t.checked) return;
      history.replaceState(null, "", "#case-" + t.id.slice(3));
      // desktop: a reader scrolled deep into a long case would land mid-way into the next one
      const p = document.getElementById("projects");
      if (desk.matches && p && p.getBoundingClientRect().top < 0) p.scrollIntoView({ block: "start" });
    };
    // phones: opening a case by tap gives it a shareable hash too
    const opened = (e: Event) => {
      const d = e.target as HTMLElement;
      if (!desk.matches && d.matches?.(".cs-d") && (d as HTMLDetailsElement).open) {
        const art = d.closest(".cs-panel");
        if (art?.id) history.replaceState(null, "", "#" + art.id);
      }
    };
    sync(); go();
    document.addEventListener("toggle", opened, true);
    desk.addEventListener("change", sync);
    window.addEventListener("hashchange", go);
    document.addEventListener("change", pick);
    return () => {
      desk.removeEventListener("change", sync);
      window.removeEventListener("hashchange", go);
      document.removeEventListener("change", pick);
      document.removeEventListener("toggle", opened, true);
    };
  }, []);
  return null;
}
