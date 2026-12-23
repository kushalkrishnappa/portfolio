import type { ReactNode } from "react";

/** A WebTUI box with its title cut into the top border; `n` is the jump key. */
export default function Pane({ id, n, title, children, className = "" }: {
  id: string;
  n?: number;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} box-="round" className={`pane relative ${className}`}>
      <h2 id={`${id}-h`} className="pane-title">
        <span className="pane-type">{n !== undefined && <span className="k" aria-hidden="true">[{n}]</span>} {title}</span>
      </h2>
      {children}
    </section>
  );
}
