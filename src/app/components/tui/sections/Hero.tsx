import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { RESUME_HREF } from "@/app/components/tui/sections";
import "./Hero.css";

const social = (name: string) => profile.socials.find((s) => s.name === name)!.url;
const line = (i: number) => ({ "--i": i }) as CSSProperties;

const FACTS: [string, string][] = [
  ["role", "Backend & platform engineer"],
  ["edu", "MS CS @ Northeastern · 4.0 GPA"],
  ["exp", "2.5+ yrs · RoonCyber.AI · Everpure (Pure Storage) · Mercedes-Benz R&D"],
  ["stack", "Go · Python · Kubernetes · Temporal · AWS · PostgreSQL"],
  ["loc", "Boston, MA"],
];
const SWATCH = [
  ["accent", "ok", "info", "warn"],
  ["foreground0", "foreground1", "foreground2", "background1", "background2", "background3"],
];

/** whoami pane: left = name, pitch, proof, actions; right = neofetch-style facts. */
export default function Hero() {
  return (
    <div className="boot grid gap-x-[4ch] gap-y-[1lh] pt-[.5lh] md:grid-cols-[minmax(0,1fr)_auto]">
      <div className="flex min-w-0 flex-col gap-[1lh]">
        <p className="dim" style={line(0)} aria-hidden="true">
          <span className="accent">$</span> <span className="boot-type">whoami</span>
        </p>

        <h1 style={line(5)} className="text-[clamp(1.9rem,8.5vw,3.75rem)] leading-[1.05] tracking-tight text-[var(--foreground0)]">
          {profile.name}
        </h1>

        <p style={line(7)} className="max-w-[60ch]">
          Distributed systems that repair fleets on their own, keep tenants isolated and get
          the right alert out in under a minute.
        </p>

        <p style={line(8)} className="border-l-2 border-[var(--accent)] pl-[1.5ch]">
          <strong className="accent">5 h → ~10 min</strong>{" "}
          <span className="text-[var(--foreground1)]">testbed recovery across a 9,000+ VM fleet</span>
        </p>

        <nav aria-label="Contact" style={line(9)} className="flex flex-wrap gap-x-[2ch] gap-y-[.5lh]">
          <a is-="button" href={RESUME_HREF} download="KushalKrishnappa.pdf"
            className="no-underline font-bold [--button-primary:var(--accent)]">
            résumé ↓
          </a>
          <a is-="button" box-="round" href={`mailto:${profile.email}`} className="no-underline">email</a>
          <a is-="button" box-="round" href={social("GitHub")} target="_blank" rel="noopener noreferrer" className="no-underline">github ↗</a>
          <a is-="button" box-="round" href={social("LinkedIn")} target="_blank" rel="noopener noreferrer" className="no-underline">linkedin ↗</a>
        </nav>
      </div>

      <dl style={line(6)} className="m-0 min-w-0 md:w-[44ch]">
        <dt className="sr-only">identity</dt>
        <dd className="m-0 font-bold text-[var(--foreground0)]">
          <span className="accent">kushal</span>@krishnappa
        </dd>
        <dd className="dim m-0" aria-hidden="true">-----------------</dd>
        <div className="neo-row">
          <dt className="accent font-bold">status</dt>
          <dd className="m-0">
            <span is-="badge" variant-="background0" className="[--badge-color:var(--ok)] [--badge-text:var(--background0)] font-bold">
              open to work
            </span>{" "}
            full-time from <strong>May 2027</strong>
          </dd>
        </div>
        {FACTS.map(([k, v]) => (
          <div key={k} className="neo-row">
            <dt className="accent font-bold">{k}</dt>
            <dd className="m-0 text-[var(--foreground1)]">{v}</dd>
          </div>
        ))}
        <div aria-hidden="true" className="mt-[1lh]">
          {SWATCH.map((row, i) => (
            <div key={i} className="flex flex-wrap">
              {row.map((c) => <span key={c} className="neo-sw" style={{ background: `var(--${c})` }} />)}
            </div>
          ))}
        </div>
      </dl>
    </div>
  );
}
