import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { publications } from "@/data/publications";
import { spans } from "./Skills";

export default function Education() {
  return (
    <section aria-labelledby="h-edu">
      <div className="head"><h2 id="h-edu">Education</h2></div>
      <div className="edu" id="edu">
        {education.map((e) => (
          <article key={e.school}>
            <h3>{e.school}</h3>
            <p className="list">{spans(e.gpa ? [e.degree, `GPA ${e.gpa}`] : [e.degree])}</p>
            <p className="ctx list">{spans(e.honors ? [e.period, e.honors] : [e.period])}</p>
            {e.projects && <ul>{e.projects.map((p) => <li key={p}>{p}</li>)}</ul>}
          </article>
        ))}
        <article>
          <h3>Certifications</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.name}>
                <a href={c.url}>{c.name}</a>
                <div className="ctx list cert">{spans(`${c.issuer} · ${c.date}`.split(" · "))}</div>
              </li>
            ))}
          </ul>
        </article>
        <article>
          <h3>Publication</h3>
          {publications.map((p) => (
            <p className="list" key={p.title}><a href={p.url}>{p.title}</a> <span>{p.venue}, {p.year}</span></p>
          ))}
        </article>
      </div>
    </section>
  );
}
