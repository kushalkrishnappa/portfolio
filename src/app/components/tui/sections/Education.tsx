import { education } from "@/data/education";
import { publications } from "@/data/publications";
import { certifications } from "@/data/certifications";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const Ext = () => <span aria-hidden="true">{"\u00a0↗"}</span>;
// li text wraps under its first word, not under the tree glyph
const [paper] = publications; // the one paper; the context line below is written for it

/** Degrees, the IEEE paper and certifications as compact terminal rows. */
export default function Education() {
  return (
    <div className="grid max-w-[80ch] gap-[1.5lh]">
      <div className="flex flex-col gap-[1lh]">
        {education.map((e) => (
          <article key={e.school}>
            <div className="sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-[1ch]">
              <h3 className="hi text-balance">{e.school}</h3>
              <p className="dim"><span className="max-sm:hidden" aria-hidden="true">· </span><span className="sr-only">, </span>{e.period}</p>
            </div>
            <p>
              {e.degree}
              {e.gpa && <> <span is-="badge" variant-="background2">GPA {e.gpa}</span></>}
            </p>
            {e.honors && <p className="dim">{e.honors}</p>}
            {e.coursework && <p className="dim">courses: {e.coursework.map((c, i) => <span key={c}>{i > 0 && " · "}<span className="whitespace-nowrap">{c}</span></span>)}</p>}
            {e.projects && (
              <ul marker-="tree" aria-label={`${e.school} course projects`}>
                {e.projects.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
          </article>
        ))}
      </div>

      <div className="flex flex-col gap-[1lh]">
        <section aria-labelledby="pubs-h">
          <h3 id="pubs-h" className="dim"># publication</h3>
          <p>
            <a href={paper.url} {...ext} className="hi">{paper.title}<Ext /></a>
            <br />
            <span className="dim">{paper.venue} {paper.year} · 5G base-station placement by genetic algorithm</span>
          </p>
        </section>

        <section aria-labelledby="certs-h">
          <h3 id="certs-h" className="dim"># certifications</h3>
          <ul marker-="tree">
            {certifications.filter((c) => c.featured).map((c) => (
              <li key={c.name}>
                <a href={c.url} {...ext} className="hi">{c.name}<Ext /></a>
                {c.date && <span className="dim whitespace-nowrap max-sm:block"><span className="max-sm:hidden">{"\u00a0· "}</span>{c.date}</span>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
