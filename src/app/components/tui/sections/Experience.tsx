import type { ReactNode } from "react";
import { experience, type Bullet as B } from "@/data/experience";

/** `**key phrase**` → bright bold; the rest stays a step dimmer. */
function Bullet({ text, case: id }: B) {
  return (
    <li className="text-[var(--foreground1)]">
      {text.split("**").map((part, i) =>
        i % 2 ? <strong key={i} className="hi">{part}</strong> : part,
      )}
      {id && <> <a href={`#case-${id}`} className="dim no-underline hover:underline">→ case</a></>}
    </li>
  );
}

/** One `git log --graph` row: a node + rail on the left, the entry on the right. */
function Commit({ main, end, children }: { main: boolean; end: boolean; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[1ch_1fr] gap-x-[2ch]">
      <span aria-hidden="true" className="flex flex-col items-center">
        <span className={main ? "accent" : "dim"}>{main ? "●" : "○"}</span>
        {!end && <span className="w-px flex-1 bg-[var(--background3)]" />}
      </span>
      <div className="min-w-0 pb-[1lh]">{children}</div>
    </div>
  );
}

function Bullets({ items }: { items: B[] }) {
  return (
    <ul marker-="tree" className="mt-[.5lh]">
      {items.map((b) => <Bullet key={b.text} {...b} />)}
    </ul>
  );
}

export default function Experience() {
  return (
    <ol className="max-w-[96ch]">
      {experience.map((r, i) => {
        const last = i === experience.length - 1;
        return (
          <li key={r.org}>
            <Commit main end={last && !r.previously}>
              <h3 className="text-balance text-[var(--foreground0)]">
                <span className="hi">{r.org}</span> <span className="dim">·</span>{" "}
                <span className="font-normal text-[var(--foreground1)]">{r.title}</span>
              </h3>
              <p className="dim">
                <span className="accent whitespace-nowrap">{r.period}</span>
                <span className="whitespace-nowrap">&nbsp;·&nbsp;{r.location.replace(/ /g, "\u00a0")}</span>
              </p>
              <p className="mt-[.5lh] flex flex-wrap gap-x-[1ch] gap-y-[.25lh]">
                <span className="sr-only">Stack:</span>
                {r.stack.map((s) => (
                  <span key={s} is-="badge" variant-="background2">{s}</span>
                ))}
              </p>
              <Bullets items={r.bullets} />
            </Commit>
            {r.previously && (
              <Commit main={false} end={last}>
                <h4 className="text-balance font-normal text-[var(--foreground1)]">
                  {r.previously.title} <span className="dim">· {r.previously.period}</span>
                </h4>
                <Bullets items={r.previously.bullets} />
              </Commit>
            )}
          </li>
        );
      })}
    </ol>
  );
}
