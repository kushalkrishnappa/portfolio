import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { RESUME_HREF } from "@/app/components/tui/sections";
import "./Hero.css";

const social = (name: string) => profile.socials.find((s) => s.name === name)!.url;
const line = (i: number) => ({ "--i": i }) as CSSProperties;

const K = (k: string) => <span className="dim">{k.padStart(9)}</span>;
const Row = ({ k, children }: { k: string; children: React.ReactNode }) => <>{K(k)} {children}{"\n"}</>;
const Log = ({ d, u, children }: { d: string; u: string; children: string }) => (
  <><span className="dim">{d.padEnd(9)}</span><span className="accent">{u}:</span> {children}{"\n"}</>
);

/** whoami pane: left = name, pitch, proof, actions; right = `systemctl status` of his career. */
export default function Hero() {
  return (
    <div className="boot grid gap-x-[4ch] gap-y-[1lh] pt-[.5lh] md:grid-cols-[minmax(0,1fr)_auto]">
      <div className="flex min-w-0 flex-col gap-[1lh]">
        <p className="dim" style={line(0)} aria-hidden="true">
          <span className="accent">$</span> <span className="boot-type">whoami</span>
        </p>

        <h1 className="text-[clamp(1.9rem,8.5vw,3.75rem)] leading-[1.05] tracking-tight text-[var(--foreground0)]">
          {profile.name}
        </h1>

        <p className="-mt-[.5lh]">
          <strong className="accent">Backend &amp; platform engineer</strong>
          <span className="dim"> · </span>
          <span className="text-[var(--foreground1)]">open to full-time from May 2027</span>
        </p>

        <p style={line(7)} className="max-w-[60ch]">
          Distributed systems that repair fleets on their own, keep tenants isolated and get
          the right alert out in under a minute.
        </p>

        <nav aria-label="Contact" className="hero-actions">
          <a is-="button" href={RESUME_HREF} download="KushalKrishnappa.pdf"
            className="no-underline font-bold [--button-primary:var(--accent)]">
            résumé ↓
          </a>
          <a is-="button" box-="round" href={`mailto:${profile.email}`} className="no-underline">email</a>
          <a is-="button" box-="round" href={social("GitHub")} target="_blank" rel="noopener noreferrer" className="no-underline">github ↗</a>
          <a is-="button" box-="round" href={social("LinkedIn")} target="_blank" rel="noopener noreferrer" className="no-underline">linkedin ↗</a>
        </nav>
      </div>

      <figure style={line(6)} className="m-0 min-w-0 md:w-max md:max-w-[58ch]">
        <figcaption className="sr-only">
          systemctl status kushal.service: Backend and platform engineer. MS in Computer Science at
          Northeastern, 4.0 GPA. Active, seeking full-time work from May 2027. Based in Boston, MA.
          Stack: Go, Python, Kubernetes, Temporal, AWS, PostgreSQL. Roles: RoonCyber.AI software
          engineer co-op 2026; Everpure (Pure Storage) member of technical staff 2, 2023 to 2024;
          Mercedes-Benz R&amp;D software engineer 2022. Journal: AI Identities launched on the board&apos;s
          date; alert bell from PRD to production in 18 days; 1,500 dev VMs moved from Ubuntu 14 to 22 behind a permanent release gate.
        </figcaption>
        <div className="unit unit-full" tabIndex={0} role="region" aria-label="systemctl status kushal.service, scrollable">
          <pre aria-hidden="true">
            <span className="dim">$ </span>systemctl status kushal.service{"\n"}
            <span className="ok">●</span> <strong>kushal.service</strong> - Backend &amp; platform engineer{"\n"}
            <Row k="Loaded:">loaded (MS CS Northeastern · 4.0 GPA)</Row>
            <Row k="Active:"><span className="ok">active (seeking)</span> · full-time May 2027</Row>
            <Row k="Docs:">man kushal · <a href={RESUME_HREF} download="KushalKrishnappa.pdf" tabIndex={-1}>résumé.pdf</a></Row>
            <Row k="Location:">Boston, MA</Row>
            <Row k="Stack:">Go · Python · Kubernetes · Temporal</Row>
            {"          AWS · PostgreSQL\n"}
            <Row k="CGroup:">/roles</Row>
            {"          "}<span className="dim">├─</span> RoonCyber.AI   swe co-op     2026{"\n"}
            {"          "}<span className="dim">├─</span> Everpure       mts 2         2023–24{"\n"}
            {"          "}<span className="dim">└─</span> Mercedes-Benz  swe           2022{"\n"}
            {"\n"}
            <Log d="Jul 21" u="roon">AI Identities shipped on time</Log>
            <Log d="2026" u="roon">alert bell PRD → prod in 18 days</Log>
            <Log d="2023–24" u="pure">Ubuntu 14 → 22 gate, 1,500 VMs</Log>
          </pre>
        </div>
        <div className="unit-compact" aria-hidden="true">
          <p><span className="dim">$ </span>systemctl status kushal.service</p>
          <p><span className="ok">●</span> <strong>kushal.service</strong> - Backend &amp; platform engineer</p>
          <p><span className="dim">Active: </span><span className="ok">active (seeking)</span> · full-time May 2027</p>
          <p className="dim">CGroup: /roles</p>
          <p><span className="dim">├─</span> RoonCyber.AI <span className="dim">swe co-op 2026</span></p>
          <p><span className="dim">├─</span> Everpure <span className="dim">mts 2 2023–24</span></p>
          <p><span className="dim">└─</span> Mercedes-Benz <span className="dim">swe 2022</span></p>
          {[["Jul 21", "roon", "AI Identities shipped on time"], ["2026", "roon", "alert bell PRD → prod in 18 days"], ["2023–24", "pure", "Ubuntu 14 → 22 gate, 1,500 VMs"]].map(([d, u, t]) => (
            <p key={t} className="mt-[.5lh]"><span className="dim">{d}</span><br /><span className="accent">{u}:</span> {t}</p>
          ))}
        </div>
      </figure>
    </div>
  );
}
