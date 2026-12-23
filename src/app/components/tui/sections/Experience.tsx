import type { ReactNode } from "react";
import { experience, type Bullet as B } from "@/data/experience";

/** `**key phrase**` → bright bold; the rest stays a step dimmer. */
function Bullet({ text }: B) {
  return (
    <li className="text-[var(--foreground1)]">
      {text.split("**").map((part, i) =>
        i % 2 ? <strong key={i} className="hi">{part}</strong> : part,
      )}
    </li>
  );
}

/** One `git log --graph` row: a node + rail on the left, the entry on the right. */
function Commit({ main, end, children }: { main: boolean; end: boolean; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[1ch_1fr] gap-x-[2ch] max-sm:gap-x-[1ch]">
      <span aria-hidden="true" className="flex flex-col items-center">
        <span className={main ? "accent" : "dim"}>{main ? "●" : "○"}</span>
        {!end && <span className="exp-rail w-px flex-1 bg-[var(--background3)]" />}
      </span>
      <div className={`min-w-0 ${end ? "" : "pb-[2lh]"}`}>{children}</div>
    </div>
  );
}

function Bullets({ items }: { items: B[] }) {
  return (
    <ul marker-="tree" className="mt-[.75lh] max-w-[80ch] [&>li+li]:mt-[.4lh]">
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
                <span className="hi">{r.org}</span><span className="dim max-sm:hidden">{"\u00a0·"}</span>{" "}
                <span className="font-normal text-[var(--foreground1)] whitespace-nowrap max-sm:block">{r.title}</span>
              </h3>
              <p className="dim">
                <span className="whitespace-nowrap"><span className="text-[var(--foreground1)]">{r.period}</span>{"\u00a0·"}</span>{" "}
                <span className="whitespace-nowrap">{r.location}</span>
              </p>
              <p className="dim"><span className="sr-only">Stack: </span>{r.stack.map((s) => s.replaceAll(" ", "\u00a0")).join("\u00a0· ")}</p>
              <Bullets items={r.bullets} />
            </Commit>
            {r.previously && (
              <Commit main={false} end={last}>
                <h4 className="text-balance font-normal text-[var(--foreground1)]">
                  <span className="whitespace-nowrap">{r.previously.title}<span className="dim">{"\u00a0·"}</span></span> <span className="dim">{r.previously.period}</span>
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
