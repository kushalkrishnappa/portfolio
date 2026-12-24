import { skillGroups } from "@/data/skills";
import Dots from "../Dots";
import { profile } from "@/data/profile";

// What a backend/platform recruiter scans for: bold and bright.
const KEY = new Set([...profile.chips, "gRPC", "Docker", "Terraform", "Redis", "Linux"]);

function Groups({ groups }: { groups: typeof skillGroups }) {
  return (
    <ul marker-="tree">
      {groups.map((g) => (
        <li key={g.label} className="flex flex-wrap">
          <h3 className="w-[26ch] shrink-0 font-normal text-[var(--foreground1)]">{g.label}</h3>
          <p className="basis-full pl-[2ch] max-[22.5rem]:pl-[1ch] lg:basis-0 lg:flex-1 lg:pl-0">
            <Dots items={g.skills.map((s) => <span key={s} className={KEY.has(s) ? "hi font-bold" : "hi"}>{s}</span>)} />
          </p>
        </li>
      ))}
    </ul>
  );
}

/** `tree`-style core skill groups. */
export default function Stack() {
  return (
    <>
      <p className="dim">
        <span aria-hidden="true">$ tree stack/ · </span>core tools, grouped
      </p>
      <Groups groups={skillGroups} />
    </>
  );
}
