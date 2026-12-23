import { profile } from "@/data/profile";
import { SECTIONS } from "@/app/components/tui/sections";

// Separators only on desktop, where the line never wraps.
const sep = <span className="dim max-sm:hidden" aria-hidden="true">│</span>;

/** vim/tmux-style statusline closing the page. */
export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center gap-x-[1ch] bg-[var(--background1)] pr-[1ch] text-[var(--foreground1)]">
      <span is-="badge" className="[--badge-color:var(--accent)] [--badge-text:var(--background0)] font-bold">NORMAL</span>
      <span className="text-[var(--foreground0)] max-sm:hidden">kushalkrishnappa.com</span>
      {sep}
      <span className="dim max-sm:hidden"><kbd>1</kbd>–<kbd>{SECTIONS.length}</kbd> jump · <kbd>t</kbd> theme</span>
      <span className="flex flex-wrap gap-x-[1ch] ml-auto">
        <a href="https://webtui.ironclad.sh" target="_blank" rel="noopener noreferrer">built with WebTUI</a>
        {sep}
        <span className="dim">© 2026<span className="max-sm:hidden"> {profile.name}</span></span>
      </span>
    </footer>
  );
}
