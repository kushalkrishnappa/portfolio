import type { ReactNode } from "react";

/** A WebTUI box with its title cut into the top border; `n` is the jump key. */
export default function Pane({ id, alias, n, title, children, className = "" }: {
  id: string;
  /** an older anchor for the same section (old bookmarks, old résumé links) */
  alias?: string;
  n?: number;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} box-="round" className={`pane relative ${className}`}>
      {alias && <span id={alias} className="absolute top-0" aria-hidden="true" />}
      <h2 id={`${id}-h`} className="pane-title">
        <span className="pane-type">{n !== undefined && <span className="k" aria-hidden="true">[{n}]</span>} {title}</span>
      </h2>
      {children}
    </section>
  );
}
