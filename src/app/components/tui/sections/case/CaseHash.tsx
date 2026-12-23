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
      a.scrollIntoView({ block: "start" });
    };
    const pick = (e: Event) => {
      const t = e.target as HTMLInputElement;
      if (t.name === "case" && t.checked) history.replaceState(null, "", "#case-" + t.id.slice(3));
    };
    sync(); go();
    desk.addEventListener("change", sync);
    window.addEventListener("hashchange", go);
    document.addEventListener("change", pick);
    return () => {
      desk.removeEventListener("change", sync);
      window.removeEventListener("hashchange", go);
      document.removeEventListener("change", pick);
    };
  }, []);
  return null;
}
