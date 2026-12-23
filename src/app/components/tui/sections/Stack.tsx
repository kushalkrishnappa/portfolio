import { skillGroups, moreSkills } from "@/data/skills";
import { profile } from "@/data/profile";

// What a backend/platform recruiter scans for: bold and bright.
const KEY = new Set([...profile.chips, "gRPC", "Docker", "Terraform", "Redis", "Linux"]);

function Groups({ groups, core }: { groups: typeof skillGroups; core: boolean }) {
  return (
    <ul marker-="tree">
      {groups.map((g) => (
        <li key={g.label} className="flex flex-wrap">
          <h3 className="w-[26ch] shrink-0 font-normal text-[var(--foreground1)]">{g.label}</h3>
          <p className="basis-full pl-[2ch] sm:basis-0 sm:flex-1 sm:pl-0">
            {g.skills.map((s, i) => (
              <span key={s}>
                {/* separator trails its item, so a wrapped line never starts with "·" */}
                <span className="whitespace-nowrap">
                  <span className={!core ? "dim" : KEY.has(s) ? "hi font-bold" : "hi"}>{s}</span>
                  {i < g.skills.length - 1 && <><span className="sr-only">,</span><span className="dim" aria-hidden="true"> ·</span></>}
                </span>{" "}
              </span>
            ))}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** `tree`-style core skill groups, with the long tail folded into a <details>. */
export default function Stack() {
  return (
    <>
      <p className="dim">
        $ tree stack/ <span aria-hidden="true">·</span> core tools, grouped
      </p>
      <Groups groups={skillGroups} core />
      <details className="mt-[1lh]">
        <summary className="dim cursor-pointer">more tools</summary>
        <Groups groups={moreSkills} core={false} />
      </details>
    </>
  );
}
