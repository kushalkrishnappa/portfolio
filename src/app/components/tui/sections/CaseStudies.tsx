import { Fragment } from "react";
import Dots from "../Dots";
import { caseStudies, sideProjects, type CaseStudy } from "@/data/caseStudies";
import CaseHash from "./case/CaseHash";
import FleetSim from "./FleetSim";
import "./case/case-studies.css";

/** Arrowheads on the diagram: each gets a staggered colour pulse (data flowing, reading order). */
const ARROW = /([►▶▼▲→])/;

/** `{bright}` and `⟦accent⟧` spans inside dim art (see src/data/caseStudies.ts).
 *  Each line is its own span (--i) so CSS can print the diagram in line by line. */
function Art({ src }: { src: string }) {
  let a = 0;
  const arrows = (t: string, k: string) =>
    t.split(ARROW).map((x, j) => (ARROW.test(x) ? <span key={k + j} className="ar" style={{ "--a": a++ } as React.CSSProperties}>{x}</span> : x));
  const lines = src.split("\n");
  return lines.map((line, n) => (
    <span key={n} className="cl" style={{ "--i": n } as React.CSSProperties}>
      {line.split(/(\{[^}]*\}|⟦[^⟧]*⟧)/).map((s, i) =>
        s.startsWith("{") ? <span key={i} className="hi">{arrows(s.slice(1, -1), `${i}.`)}</span>
        : s.startsWith("⟦") ? <span key={i} className="accent">{arrows(s.slice(1, -1), `${i}.`)}</span>
        : arrows(s, `${i}.`),
      )}
      {n < lines.length - 1 ? "\n" : ""}
    </span>
  ));
}

const link = "hi underline decoration-[var(--foreground2)] underline-offset-2 hover:decoration-[var(--accent)] pointer-coarse:py-[12px] pointer-coarse:-my-[12px]"; // 44px touch target, layout unchanged
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Detail({ c, n }: { c: CaseStudy; n: number }) {
  return (
    <article id={`case-${c.id}`} aria-labelledby={`case-${c.id}-h`} className="cs-panel min-w-0">
      <details className="cs-d">
      <summary className="cs-sum">
        <span className="cs-sum-mark" aria-hidden="true" />
        <span className="accent">{String(n).padStart(2, "0")}</span> <span className="hi">{c.title}</span>
        <span className="block pl-[5ch]"><strong className="accent">{c.metric}</strong> <span className="dim">{c.context}</span></span>
      </summary>
      <h3 id={`case-${c.id}-h`} className="hi cs-head">{c.title}</h3>
      <p className="dim"><Dots items={[c.org, c.year]} /></p>
      <dl className="cs-psr mt-[1lh]">
        <dt>problem</dt><dd>{c.problem}</dd>
        <dt>built</dt><dd>{c.built}</dd>
        {c.chose && <><dt>decision</dt><dd>{c.chose}</dd></>}
        <dt>result</dt>
        <dd>
          <span className="hi">{c.result}</span>
          {c.link && <> <a className={link} href={c.link.href} {...ext}>{c.link.label}<span aria-hidden="true">{"\u00a0↗"}</span></a></>}
        </dd>
      </dl>
      <p className="mt-[1lh] flex flex-wrap gap-x-[1ch] gap-y-[.5lh]">
        <span className="sr-only">Stack:</span>
        <span className="dim"><Dots items={c.stack} /></span>
      </p>
      {/* the reconciler at work: where "restoring / rebuilding" means something */}
      {c.id === "fleet" && <div className="mt-[1lh]"><FleetSim /></div>}
      <figure className="mt-[1lh]">
        <div className="cs-scroll" role="region" aria-label={`${c.title} architecture diagram`}>
          <pre className="cs-art dim" aria-hidden="true" style={{ "--cols": Math.max(...c.diagram.split("\n").map((l) => [...l.replace(/[{}⟦⟧]/g, "")].length)) } as React.CSSProperties}><Art src={c.diagram} /></pre>
        </div>
        <figcaption className="sr-only">Diagram: {c.caption}</figcaption>
      </figure>
      </details>
    </article>
  );
}

export default function CaseStudies() {
  return (
    <>
      <p className="cs-hint dim mb-[1lh]">
        {caseStudies.length} systems · <span className="lg:hidden"><span className="hidden pointer-coarse:inline">tap</span><span className="pointer-coarse:hidden">click</span> one to open</span><span className="max-lg:hidden">pick one <span aria-hidden="true" className="pointer-coarse:hidden">(click or ↑ ↓)</span></span>
      </p>
      <CaseHash />
      <fieldset className="cs">
        <legend className="sr-only">Case studies</legend>
        {caseStudies.map((c, i) => (
          <Fragment key={c.id}>
            <input type="radio" name="case" id={`cs-${c.id}`} defaultChecked={i === 0} className="sr-only" />
            <label htmlFor={`cs-${c.id}`} className="cs-tab" style={{ "--n": i, "--rest": caseStudies.length - 1 - i } as React.CSSProperties}>
              <span className="cs-mark" aria-hidden="true">▸</span> <span className="dim">{String(i + 1).padStart(2, "0")}</span>{` ${c.title}`}
              <span className="block pl-[5ch] dim">{c.metric}</span>
            </label>
            <Detail c={c} n={i + 1} />
          </Fragment>
        ))}
      </fieldset>

      <h3 className="hi mt-[2lh]">
        also built <span className="dim font-normal" aria-hidden="true">— ls -l ~/side-projects</span>
      </h3>
      <ul className="cs-ls mt-[1lh] flex flex-col gap-[1lh]">
        {sideProjects.map((p, idx) => (
          <li key={p.name} style={{ "--i": idx } as React.CSSProperties} className="grid gap-x-[2ch] sm:grid-cols-[14ch_minmax(0,1fr)]">
            <span className="dim max-sm:order-last">{p.stack}</span>
            <span>
              <span className="dim"><Dots items={[
                p.href ? <a key="n" className={link} href={p.href} {...ext}>{p.name}/<span aria-hidden="true">{"\u00a0↗"}</span></a> : <span key="n" className="hi">{p.name}/</span>,
                ...(p.note?.split(" · ") ?? []),
                ...(p.writeup ? [<a key="w" className={link} href={p.writeup} {...ext}>write-up<span aria-hidden="true">{"\u00a0↗"}</span></a>] : []),
              ]} /></span>
              <span className="block text-[var(--foreground1)]">{p.blurb}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
