import type { ReactNode } from "react";

/** A "·"-separated run that wraps cleanly: no line starts or ends with a dot (`.dots` in globals.css). */
export default function Dots({ items }: { items: ReactNode[] }) {
  return (
    <span className="dots">
      <span>
        {items.map((x, i) => (
          <span key={i}>{x}{i < items.length - 1 && <span className="sr-only">, </span>}</span>
        ))}
      </span>
    </span>
  );
}
