import { profile } from "@/data/profile";
import { SECTIONS } from "@/app/components/tui/sections";
import KeysToggle from "@/app/components/tui/KeysToggle";

// Separators only from lg, where the items they divide are shown and the line never wraps.
const sep = <span className="dim max-lg:hidden" aria-hidden="true">│</span>;

/** vim/tmux-style statusline closing the page. */
export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center gap-x-[1ch] bg-[var(--background1)] pr-[1ch] text-[var(--foreground1)]">
      <span is-="badge" className="[--badge-color:var(--accent)] [--badge-text:var(--background0)] font-bold">NORMAL</span>
      <span className="text-[var(--foreground0)] max-lg:hidden">kushalkrishnappa.com</span>
      <span className="dim max-lg:hidden pointer-coarse:hidden" aria-hidden="true">│</span>{/* divides the key hints, hidden on touch */}
      <span className="dim max-sm:hidden pointer-coarse:hidden"><span className="in-data-[keys=off]:line-through"><kbd>1</kbd>–<kbd>{SECTIONS.length}</kbd> jump · <kbd>t</kbd> theme</span> · <KeysToggle /></span>
      <span className="flex flex-wrap gap-x-[1ch] ml-auto">
        <a href="https://webtui.ironclad.sh" target="_blank" rel="noopener noreferrer" className="max-lg:hidden">built with WebTUI</a>
        {sep}
        <span className="dim">© {new Date().getFullYear()} {profile.name}</span>{/* build year: the next deploy after New Year rolls it */}
      </span>
    </footer>
  );
}
