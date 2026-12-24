import { sideProjects } from "@/data/caseStudies";
import { spans } from "./Skills";

export default function AlsoBuilt() {
  return (
    <section aria-labelledby="h-side">
      <div className="head"><h2 id="h-side">Also built</h2></div>
      <div className="grid3" id="side">
        {sideProjects.map((p) => (
          <article className="card" key={p.name}>
            <p className="label list">{spans(p.stack.split(" · "))}</p>
            <h3>{p.href ? <a href={p.href}>{p.name}</a> : p.name}</h3>
            <p>{p.blurb}</p>
            <p className="ctx list">
              {p.note && spans(p.note.split(" · "))} {p.writeup && <a href={p.writeup}>write-up</a>}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
