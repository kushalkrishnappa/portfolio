import { caseStudies } from "@/data/caseStudies";
import { experience, type Bullet } from "@/data/experience";
import { spans } from "./Skills";

const bullets = (bs: Bullet[]) => (
  <ul>
    {bs.map((b) => (
      <li key={b.text}>
        {/* split on **…**: odd parts are the bold ones */}
        {b.text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
        {b.case && (
          <>
            {" "}
            <a className="mono" href={`#case-${b.case}`} aria-label={`case study: ${caseStudies.find((c) => c.id === b.case)?.title}`}>→ case study</a>
          </>
        )}
      </li>
    ))}
  </ul>
);

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="h-exp">
      <div className="head"><h2 id="h-exp">Experience</h2></div>
      <div id="exp">
        {experience.map((r) => (
          <article className="rev" key={r.org}>
            <div>
              <p className="label">{r.period}</p>
              <h3>{r.org}</h3>
              <p>{r.title}</p>
              <p className="ctx">{r.location}</p>
            </div>
            <div>
              {bullets(r.bullets)}
              {r.previously && (
                <>
                  <p className="label list">{spans([r.previously.title, r.previously.period])}</p>
                  {bullets(r.previously.bullets)}
                </>
              )}
              <p className="tags list">{spans(r.stack)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
