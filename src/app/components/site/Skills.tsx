import { Fragment } from "react";
import { skillGroups } from "@/data/skills";

/** `.list` items. The space between spans keeps words apart for screen readers and copy/paste. */
export const spans = (items: string[]) =>
  items.map((s) => (
    <Fragment key={s}>
      <span>{s}</span>{" "}
    </Fragment>
  ));

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="h-skills">
      <div className="head"><h2 id="h-skills">Skills</h2></div>
      <dl id="bom">
        {skillGroups.map((g) => (
          <div key={g.label}>
            <dt className="label">{g.label}</dt>
            <dd className="list">{spans(g.skills)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
