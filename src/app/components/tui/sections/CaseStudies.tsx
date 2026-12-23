import { Fragment } from "react";
import { caseStudies, sideProjects, type CaseStudy } from "@/data/caseStudies";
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

function Detail({ c }: { c: CaseStudy }) {
  return (
    <article id={`case-${c.id}`} aria-labelledby={`case-${c.id}-h`} className="cs-panel min-w-0">
      <h3 id={`case-${c.id}-h`} className="hi">{c.title}</h3>
      <p className="dim">{c.org} · {c.year}</p>
      <p className="mt-[1lh]">
        <strong className="accent">{c.metric}</strong> <span className="dim">{c.context}</span>
      </p>
      <dl className="cs-psr mt-[1lh]">
        <dt>problem</dt><dd>{c.problem}</dd>
        <dt>built</dt><dd>{c.built}</dd>
        <dt>result</dt>
        <dd>
          <span className="hi">{c.result}</span>
          {c.link && <> <a className={link} href={c.link.href}>{c.link.label} ↗</a></>}
        </dd>
      </dl>
      <p className="mt-[1lh] flex flex-wrap gap-x-[1ch] gap-y-[.5lh]">
        <span className="sr-only">Stack:</span>
        {c.stack.map((s) => <span key={s} is-="badge" variant-="background2">{s}</span>)}
      </p>
      <figure className="mt-[1lh]">
        <pre className="cs-art dim" aria-hidden="true"><Art src={c.diagram} /></pre>
        <figcaption className="sr-only">Diagram: {c.caption}</figcaption>
      </figure>
    </article>
  );
}

export default function CaseStudies() {
  return (
    <>
      <p className="cs-hint dim mb-[1lh]">
        {caseStudies.length} systems · pick one <span aria-hidden="true">(↑ ↓ once focused)</span>
      </p>
      <div
        className="cs"
        style={{ gridTemplateRows: `repeat(${caseStudies.length}, auto) 1fr` }}
      >
        {caseStudies.map((c, i) => (
          <Fragment key={c.id}>
            <input type="radio" name="case" id={`cs-${c.id}`} defaultChecked={i === 0} className="sr-only" />
            <label htmlFor={`cs-${c.id}`} className="cs-tab">
              <span className="cs-mark" aria-hidden="true">▸</span> <span className="dim">{String(i + 1).padStart(2, "0")}</span> {c.title}
              <span className="block pl-[5ch] dim">{c.metric}</span>
            </label>
            <Detail c={c} />
          </Fragment>
        ))}
      </div>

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
              <span className="block text-[var(--foreground1)]">{p.blurb}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
