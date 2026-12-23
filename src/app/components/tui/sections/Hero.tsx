import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { RESUME_HREF } from "@/app/components/tui/sections";
import "./Hero.css";

const social = (name: string) => profile.socials.find((s) => s.name === name)!.url;
const line = (i: number) => ({ "--i": i }) as CSSProperties;
const EMPLOYERS = ["RoonCyber.AI", "Everpure (Pure Storage)", "Mercedes-Benz R&D"];

/** whoami pane: name, role, availability, one proof point, and the four actions. */
export default function Hero() {
  return (
    <div className="boot flex flex-col gap-[1lh] pt-[.5lh]">
      <p className="dim" style={line(0)} aria-hidden="true">
        <span className="accent">$</span> <span className="boot-type">whoami</span>
      </p>

      <div style={line(5)}>
        <h1 className="text-[clamp(1.9rem,8.5vw,4.25rem)] leading-[1.05] tracking-tight text-[var(--foreground0)]">
          {profile.name}
        </h1>
        <p className="mt-[.5lh] text-[var(--foreground0)]">
          <span className="accent font-bold">{profile.role}</span>
          <span className="dim"><span className="max-sm:hidden"> · </span><span className="max-sm:block">Go · Python · Kubernetes · Temporal · AWS</span></span>
        </p>
      </div>

      <p style={line(6)} className="flex flex-wrap items-center gap-x-[1ch]">
        <span is-="badge" variant-="background0" className="[--badge-color:var(--ok)] [--badge-text:var(--background0)] font-bold">
          open to work
        </span>
        <span>MS CS @ Northeastern (4.0 GPA) · full-time from <strong>May 2027</strong></span>
      </p>

      <p style={line(7)} className="max-w-[72ch]">
        Distributed systems that repair fleets on their own, keep tenants isolated and get
        the right alert out in under a minute.
      </p>

      <p style={line(8)} className="border-l-2 border-[var(--accent)] pl-[1.5ch]">
        <strong className="accent">5 h → ~10 min</strong>{" "}
        <span className="text-[var(--foreground1)]">testbed recovery across a 9,000+ VM fleet</span>
      </p>

      <p style={line(9)}>
        <span className="dim">shipped at </span>
        {EMPLOYERS.map((e, i) => (
          <span key={e}>
            {i > 0 && <span className="dim"> · </span>}
            <span className="whitespace-nowrap text-[var(--foreground0)]">{e}</span>
          </span>
        ))}
      </p>

      <nav aria-label="Contact" style={line(10)} className="flex flex-wrap gap-x-[2ch] gap-y-[.5lh]">
        <a is-="button" href={RESUME_HREF} download="KushalKrishnappa.pdf"
          className="no-underline font-bold [--button-primary:var(--accent)]">
          résumé ↓
        </a>
        <a is-="button" box-="round" href={`mailto:${profile.email}`} className="no-underline">email</a>
        <a is-="button" box-="round" href={social("GitHub")} target="_blank" rel="noopener noreferrer" className="no-underline">github ↗</a>
        <a is-="button" box-="round" href={social("LinkedIn")} target="_blank" rel="noopener noreferrer" className="no-underline">linkedin ↗</a>
      </nav>
    </div>
  );
}
