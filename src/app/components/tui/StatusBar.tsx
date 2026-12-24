"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { THEMES, DEFAULT_THEME } from "./themes";
import { SECTIONS, RESUME_HREF } from "./sections";

/** Mobile browser chrome takes the status bar's colour, so it sits flush with the bar in every theme. */
function syncChrome() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--background1").trim();
  if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
}

function setTheme(id: string) {
  document.documentElement.setAttribute("data-webtui-theme", id);
  try { localStorage.setItem("theme", id); } catch {}
  syncChrome();
}

/** Sticky tmux-style top bar: section jumps (keys 1–7), theme picker (t), résumé. */
export default function StatusBar() {
  const [theme, setThemeState] = useState<string>(DEFAULT_THEME);

  const [active, setActive] = useState<string>("");
  // the t key changes the theme with focus elsewhere, so screen readers get told (WCAG 4.1.3)
  const [said, setSaid] = useState("");

  useEffect(() => {
    // active = last pane whose top has passed 35% of the viewport; the page end always means the last pane
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!document.getElementById(SECTIONS[0].id)) return setActive(""); // /blogs, 404: no panes to track
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const cur = atEnd ? SECTIONS.at(-1) : SECTIONS.findLast((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight * 0.35);
      setActive((cur ?? SECTIONS[0]).id);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    // the pre-2026-12 home page had a #writing section; it is /blogs now (other old anchors alias in page.tsx)
    if (location.pathname === "/" && location.hash === "#writing") location.replace("/blogs");
    setThemeState(document.documentElement.getAttribute("data-webtui-theme") ?? DEFAULT_THEME);
    syncChrome();
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (document.documentElement.dataset.keys === "off" || e.metaKey || e.ctrlKey || e.altKey || el.closest("input:not([type=radio]), textarea, select, [contenteditable]")) return;
      const i = Number(e.key) - 1;
      if (i >= 0 && i < SECTIONS.length) {
        location.href = `/#${SECTIONS[i].id}`; // sets the hash: back button, shareable URL, :target pane highlight
      } else if (e.key === "t") {
        const cur = document.documentElement.getAttribute("data-webtui-theme");
        const next = THEMES[(THEMES.findIndex((t) => t.id === cur) + 1) % THEMES.length].id;
        setTheme(next);
        setThemeState(next);
        setSaid(`theme: ${THEMES.find((t) => t.id === next)?.label}`);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const at = SECTIONS.findIndex((s) => s.id === active);

  const here = at >= 0 ? `${at + 1}:${SECTIONS[at].label}` : "jump";
  return (
    <header className="sticky top-0 z-50 flex items-center pointer-coarse:min-h-[44px] pointer-coarse:items-stretch whitespace-nowrap gap-x-[1ch] sm:gap-x-[2ch] bg-[var(--background1)] px-[1ch]">
      <Link href="/#about" className="flex items-center font-bold no-underline pointer-coarse:-mx-[9px] pointer-coarse:px-[9px]">
        <span className="accent"><span className="md:hidden">kk</span><span className="max-md:hidden">kushal</span></span><span className="dim">@</span><span className="max-md:hidden">krishnappa</span>
      </Link>
      {/* same landmark as the link list below, which replaces it from 69rem; gaps copied from the header so ▾ sits where it did */}
      <nav aria-label="Sections" className="flex items-center self-stretch pointer-coarse:items-stretch gap-x-[1ch] sm:gap-x-[2ch] min-[69rem]:hidden">
      <select
        aria-label="Jump to section"
        value=""
        onChange={(e) => { if (e.target.value) { location.href = `/#${e.target.value}`; e.target.value = ""; } }} // "/#…", not just the hash, so it works from /blogs too
        // width in ch, not field-sizing (Safari < 26 sizes a select to its widest option); +2ch for the ▾ padding
        style={{ width: `${here.length + 2}ch` }}
        className="pr-[2ch] appearance-none bg-[var(--background1)] text-[var(--foreground0)] font-[inherit]"
      >
        {/* tmux-style window name: where you are, and the menu to go elsewhere */}
        <option value="">{here}</option>
        {SECTIONS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
      </select>
      <span aria-hidden="true" className="dim pointer-events-none self-center -ml-[1ch]">▾</span>
      </nav>
      <nav aria-label="Sections" className="hidden min-[69rem]:flex self-center gap-x-[1ch]">
        {SECTIONS.map((s, i) => (
          <Link key={s.id} href={`/#${s.id}`} aria-current={active === s.id ? "true" : undefined}
            className="pointer-coarse:py-[10.75px] no-underline hover:text-[var(--foreground0)] text-[var(--foreground1)] aria-[current=true]:text-[var(--foreground0)] aria-[current=true]:font-bold aria-[current=true]:underline underline-offset-4">
            <span className="dim">{i + 1}</span>{` ${s.label}`}
          </Link>
        ))}
      </nav>
      <span className="ml-auto flex min-w-0 items-center pointer-coarse:items-stretch gap-x-[1ch] md:gap-x-[2ch]">
        <label className="relative flex min-w-0 items-center gap-x-[1ch] max-sm:has-[:focus-visible]:outline max-sm:has-[:focus-visible]:outline-[var(--accent)]">
          <span aria-hidden="true" className="dim hidden sm:inline">theme <kbd className="pointer-coarse:hidden">t</kbd></span>
          {/* phones: the name would clip, so a swatch of the theme's own colours stands in; the select sits invisibly on top */}
          <span aria-hidden="true" className="sm:hidden"><span className="accent">█</span><span className="text-[var(--ok)]">█</span><span className="text-[var(--warn)]">█</span></span>
          <select
            value={theme}
            aria-label="Colour theme (key t)"
            onChange={(e) => { setTheme(e.target.value); setThemeState(e.target.value); }}
            style={{ "--w": `${(THEMES.find((t) => t.id === theme)?.label.length ?? 6) + 2}ch` } as React.CSSProperties}
            className="sm:w-[var(--w)] min-w-0 pointer-coarse:self-stretch pr-[2ch] max-sm:absolute max-sm:inset-0 max-sm:opacity-0 appearance-none bg-[var(--background1)] text-[var(--foreground0)] font-[inherit]"
          >
            {THEMES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
          <span aria-hidden="true" className="dim pointer-events-none sm:-ml-[1ch] max-[22.5rem]:hidden">▾</span>
        </label>
        <a href={RESUME_HREF} download="KushalKrishnappa.pdf" className="flex items-center accent font-bold"><span aria-hidden="true">[</span>résumé<span className="sr-only"> (PDF)</span><span aria-hidden="true">{"\u00a0↓]"}</span></a>
      </span>
      <span role="status" className="sr-only">{said}</span>
    </header>
  );
}
