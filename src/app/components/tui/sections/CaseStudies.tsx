import { Fragment } from "react";
import { caseStudies, sideProjects, type CaseStudy } from "@/data/caseStudies";
import CaseHash from "./case/CaseHash";
import "./case/case-studies.css";

/** `{bright}` and `⟦accent⟧` spans inside dim art (see src/data/caseStudies.ts). */
function Art({ src }: { src: string }) {
  return src.split(/(\{[^}]*\}|⟦[^⟧]*⟧)/).map((s, i) =>
    s.startsWith("{") ? <span key={i} className="hi">{s.slice(1, -1)}</span>
    : s.startsWith("⟦") ? <span key={i} className="accent">{s.slice(1, -1)}</span>
    : s,
  );
}

const link = "hi underline decoration-[var(--foreground2)] underline-offset-2 hover:decoration-[var(--accent)]";

function Detail({ c, n, open }: { c: CaseStudy; n: number; open: boolean }) {
  return (
    <article id={`case-${c.id}`} aria-labelledby={`case-${c.id}-h`} className="cs-panel min-w-0">
      <details open={open} className="cs-d">
      <summary className="cs-sum">
        <span className="cs-sum-mark" aria-hidden="true" />
        <span className="accent">{String(n).padStart(2, "0")}</span> <span className="hi">{c.title}</span>
        <span className="block pl-[5ch]"><strong className="accent">{c.metric}</strong> <span className="dim">{c.context}</span></span>
      </summary>
      <h3 id={`case-${c.id}-h`} className="hi cs-head">{c.title}</h3>
      <p className="dim">{c.org} · {c.year}</p>
      <dl className="cs-psr mt-[1lh]">
        <dt>problem</dt><dd>{c.problem}</dd>
        <dt>built</dt><dd>{c.built}</dd>
        {c.chose && <><dt>chose</dt><dd>{c.chose}</dd></>}
        <dt>result</dt>
        <dd>
          <span className="hi">{c.result}</span>
          {c.link && <> <a className={link} href={c.link.href}>{c.link.label}{"\u00a0↗"}</a></>}
        </dd>
      </dl>
      <p className="mt-[1lh] flex flex-wrap gap-x-[1ch] gap-y-[.5lh]">
        <span className="sr-only">Stack:</span>
        {c.stack.map((s) => <span key={s} is-="badge" variant-="background2">{s}</span>)}
      </p>
      <figure className="mt-[1lh]">
        <div className="cs-scroll" tabIndex={0} role="region" aria-label={`${c.title} architecture diagram (scrolls sideways)`}>
          <pre className="cs-art dim" aria-hidden="true"><Art src={c.diagram} /></pre>
        </div>
        <p className="cs-more dim" aria-hidden="true">→ scroll</p>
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
        {caseStudies.length} systems · pick one <span aria-hidden="true">(click or ↑ ↓)</span>
      </p>
      <CaseHash />
      <fieldset
        className="cs"
        style={{ gridTemplateRows: `repeat(${caseStudies.length}, auto) 1fr` }}
      >
        <legend className="sr-only">Case studies</legend>
        {caseStudies.map((c, i) => (
          <Fragment key={c.id}>
            <input type="radio" name="case" id={`cs-${c.id}`} defaultChecked={i === 0} className="sr-only" />
            <label htmlFor={`cs-${c.id}`} className="cs-tab">
              <span className="cs-mark" aria-hidden="true">▸</span> <span className="dim">{String(i + 1).padStart(2, "0")}</span> {c.title}
              <span className="block pl-[5ch] dim">{c.metric}</span>
            </label>
            <Detail c={c} n={i + 1} open={i === 0} />
          </Fragment>
        ))}
      </fieldset>

      <h3 className="hi mt-[2lh]">
        also built <span className="dim font-normal" aria-hidden="true">— ls -l ~/side-projects</span>
      </h3>
      <ul className="cs-ls mt-[.5lh] flex flex-col gap-[.5lh]">
        {sideProjects.map((p) => (
          <li key={p.name} className="grid gap-x-[2ch] sm:grid-cols-[10ch_14ch_minmax(0,1fr)]">
            <span className="dim hidden sm:block" aria-hidden="true">{p.href ? "drwxr-xr-x" : "drwx------"}</span>
            <span className="dim">{p.stack}</span>
            <span>
              {p.href ? <a className={link} href={p.href}>{p.name}/</a> : <span className="hi">{p.name}/</span>}
              {p.note && <span className="dim"> · {p.note}</span>}
              {p.writeup && <> <span className="dim">·</span> <a className={link} href={p.writeup}>write-up{"\u00a0↗"}</a></>}
              <span className="block text-[var(--foreground1)]">{p.blurb}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
