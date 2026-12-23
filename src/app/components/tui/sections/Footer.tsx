import { profile } from "@/data/profile";

const sep = <span className="dim" aria-hidden="true">│</span>;

/** vim/tmux-style statusline closing the page. */
export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center gap-x-[1ch] bg-[var(--background1)] pr-[1ch] text-[var(--foreground1)]">
      <span is-="badge" className="[--badge-color:var(--accent)] [--badge-text:var(--background0)] font-bold">NORMAL</span>
      <span className="text-[var(--foreground0)]">kushalkrishnappa.com</span>
      {sep}
      <span className="dim max-sm:hidden"><kbd>1</kbd>–<kbd>7</kbd> jump · <kbd>t</kbd> theme</span>
      <span className="flex flex-wrap gap-x-[1ch] sm:ml-auto">
        {profile.socials.map((s) => (
          <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name.toLowerCase()}</a>
        ))}
        {sep}
        <a href="https://webtui.ironclad.sh" target="_blank" rel="noopener noreferrer">built with WebTUI</a>
        {sep}
        <span className="dim">© 2026 {profile.name}</span>
      </span>
    </footer>
  );
}
