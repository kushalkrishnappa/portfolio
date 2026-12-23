import { education } from "@/data/education";
import { publications } from "@/data/publications";
import { certifications } from "@/data/certifications";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const Ext = () => <span aria-hidden="true">{"\u00a0↗"}</span>;
// li text wraps under its first word, not under the tree glyph
const earlier = certifications.filter((c) => !c.featured);
const [paper] = publications; // the one paper; the context line below is written for it

/** Degrees, the IEEE paper and certifications as compact terminal rows. */
export default function Education() {
  return (
    <div className="grid gap-[1lh] lg:grid-cols-[3fr_2fr] lg:gap-x-[3ch]">
      <div className="flex flex-col gap-[1lh]">
        {education.map((e) => (
          <article key={e.school}>
            <div className="sm:flex sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-[2ch]">
              <h3 className="hi text-balance">{e.school}</h3>
              <p className="dim"><span className="sr-only">, </span>{e.period}</p>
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
          <details>
            <summary className="dim cursor-pointer">earlier certifications</summary>
            <ul marker-="tree">
              {earlier.map((c) => (
                <li key={c.name} className="dim">
                  {c.url ? <a href={c.url} {...ext} className="dim">{c.name}<Ext /></a> : c.name}
                  {c.date && <span className="whitespace-nowrap max-sm:block"><span className="max-sm:hidden">{"\u00a0· "}</span>{c.date}</span>}
                </li>
              ))}
            </ul>
          </details>
        </section>
      </div>
    </div>
  );
}
