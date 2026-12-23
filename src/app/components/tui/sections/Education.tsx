import { education } from "@/data/education";
import { publications } from "@/data/publications";
import { certifications } from "@/data/certifications";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const Ext = () => <span aria-hidden="true"> ↗</span>;
// li text wraps under its first word, not under the tree glyph
const HANG = "[&>li]:pl-[2ch] [&>li]:-indent-[2ch]";
const earlier = certifications.filter((c) => !c.featured);
const [paper] = publications; // the one paper; the context line below is written for it

/** Degrees, the IEEE paper and certifications as compact terminal rows. */
export default function Education() {
  return (
    <div className="grid gap-[1lh] lg:grid-cols-[3fr_2fr] lg:gap-x-[3ch]">
      <div className="flex flex-col gap-[1lh]">
        {education.map((e) => (
          <article key={e.school}>
            <h3 className="flex flex-wrap justify-between gap-x-[2ch]">
              <span className="hi">{e.school}</span>
              <span className="dim font-normal">{e.period}</span>
            </h3>
            <p>
              {e.degree}
              {e.gpa && <> <span is-="badge" variant-="background2">GPA {e.gpa}</span></>}
            </p>
            {e.honors && <p className="dim">{e.honors}</p>}
            <p className="dim">courses: {e.coursework.join(" · ")}</p>
            {e.projects && (
              <ul marker-="tree" aria-label={`${e.school} course projects`} className={HANG}>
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
          <ul marker-="tree" className={HANG}>
            {certifications.filter((c) => c.featured).map((c) => (
              <li key={c.name}>
                <a href={c.url} {...ext} className="hi">{c.name}<Ext /></a>
                {c.date && <span className="dim"> · {c.date}</span>}
              </li>
            ))}
          </ul>
          <p className="dim">
            earlier:{" "}
            {earlier.map((c, i) => (
              <span key={c.name}>
                {i > 0 && " · "}
                {c.url ? <a href={c.url} {...ext} className="dim">{c.name}</a> : c.name}
              </span>
            ))}
          </p>
        </section>
      </div>
    </div>
  );
}
