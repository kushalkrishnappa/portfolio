import { skillGroups } from "@/data/skills";
import { profile } from "@/data/profile";

// What a backend/platform recruiter scans for: shown bright and first in each group.
const KEY = new Set([...profile.chips, "gRPC", "Docker", "Terraform", "Redis", "Linux"]);

/** `tree`-style skill groups: key skills bright, the rest dim. */
export default function Stack() {
  return (
    <>
      <p className="dim">
        $ tree stack/ <span aria-hidden="true">·</span> <span className="hi">bright</span> = core
      </p>
      <ul marker-="tree">
        {skillGroups.map((g) => {
          const skills = [...g.skills.filter((s) => KEY.has(s)), ...g.skills.filter((s) => !KEY.has(s))];
          return (
            <li key={g.label} className="flex flex-wrap">
              <h3 className="w-[18ch] shrink-0 font-normal text-[var(--foreground1)]">{g.label}</h3>
              <p className="basis-full pl-[2ch] sm:basis-0 sm:flex-1 sm:pl-0">
                {skills.map((s, i) => (
                  <span key={s}>
                    {i > 0 && <span className="dim" aria-hidden="true"> · </span>}
                    <span className={KEY.has(s) ? "hi font-bold" : "dim"}>{s}</span>
                    {i < skills.length - 1 && <span className="sr-only">,</span>}
                  </span>
                ))}
              </p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
