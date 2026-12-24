import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { RESUME_HREF } from "@/app/components/tui/sections";
import Dots from "@/app/components/tui/Dots";
import "./Hero.css";

const social = (name: string) => profile.socials.find((s) => s.name === name)!.url;
const line = (i: number) => ({ "--i": i }) as CSSProperties;

const K = (k: string) => <span className="dim">{k.padStart(9)}</span>;
const Row = ({ k, children }: { k: string; children: React.ReactNode }) => <>{K(k)} {children}{"\n"}</>;

/** whoami pane: left = name, pitch, proof, actions; right = `systemctl status` of his career. */
export default function Hero() {
  return (
    <div className="boot grid gap-x-[4ch] gap-y-[1lh] lg:grid-cols-[minmax(0,1fr)_auto]">
      <div className="flex min-w-0 flex-col gap-[1lh]">
        <p className="dim print:hidden" style={line(0)} aria-hidden="true">
          <span className="accent">$</span> <span className="boot-type">whoami</span>
        </p>

        <h1 className="text-[clamp(1.9rem,8.5vw,3.75rem)] print:text-[2.5rem] leading-[1.05] tracking-tight text-[var(--foreground0)]">
          {profile.name}
        </h1>

        <p className="-mt-[.5lh]">
          <strong className="accent">Backend &amp; platform engineer</strong>
          <br />
          <span className="text-[var(--foreground1)]">open to full-time from May 2027</span>
        </p>

        <p style={line(7)} className="max-w-[60ch] text-balance">
          Distributed systems that repair fleets of machines on their own, keep every tenant&apos;s data isolated and get
          the right alert out within a minute.
        </p>

        <nav aria-label="Contact" className="hero-actions">
          <a is-="button" href={RESUME_HREF} download="KushalKrishnappa.pdf"
            className="no-underline font-bold [--button-primary:var(--accent)]">
            résumé<span className="sr-only"> (PDF)</span><span aria-hidden="true">{"\u00a0↓"}</span>
          </a>
          <a is-="button" box-="round" href={`mailto:${profile.email}`} className="no-underline">email</a>
          <a is-="button" box-="round" href={social("GitHub")} target="_blank" rel="noopener noreferrer" className="no-underline">github<span aria-hidden="true">{"\u00a0↗"}</span></a>
          <a is-="button" box-="round" href={social("LinkedIn")} target="_blank" rel="noopener noreferrer" className="no-underline">linkedin<span aria-hidden="true">{"\u00a0↗"}</span></a>
        </nav>
        {/* print hides the buttons above; a printout still needs a way to reach him on page 1 */}
        <p className="hidden print:block">
          <Dots items={["kushalkrishnappa.com", profile.email, social("LinkedIn").replace("https://", ""), social("GitHub").replace("https://", "")]} />
        </p>
      </div>

      <figure style={line(6)} className="m-0 min-w-0 md:w-max md:max-w-[58ch] md:self-center">
        <figcaption className="sr-only">
          systemctl status kushal.service: 2.5 years full-time plus an 8-month co-op. MS in Computer Science at
          Northeastern, 4.0 GPA. Active, seeking full-time work from May 2027. Based in Boston, MA.
          Stack: Go, Python, Kubernetes, Temporal, AWS, PostgreSQL. Roles: RoonCyber.AI software
          engineer co-op 2026; Everpure (Pure Storage) member of technical staff 2, 2023 to 2024;
          Mercedes-Benz R&amp;D software engineer 2022.
        </figcaption>
        <div className="unit unit-full">
          <pre aria-hidden="true">
            <span className="dim">$ </span>systemctl status kushal.service{"\n"}
            <span className="ok">●</span> <strong>kushal.service</strong> - 2.5 yrs full-time + 8-mo co-op{"\n"}
            <Row k="Loaded:">loaded (MS CS Northeastern · 4.0 GPA)</Row>
            <Row k="Active:"><span className="ok">active (seeking)</span> <span className="spin" aria-hidden="true" /></Row>
            <Row k="Location:">Boston, MA</Row>
            <Row k="Stack:">Go · Python · Kubernetes · Temporal</Row>
            {"          AWS · PostgreSQL\n"}
            <Row k="CGroup:">/roles</Row>
            {"          "}<span className="dim">├─</span> RoonCyber.AI   swe co-op     2026{"\n"}
            {"          "}<span className="dim">├─</span> Pure Storage   mts 2         2023–24{"\n"}
            {"          "}<span className="dim">└─</span> Mercedes-Benz  swe           2022{"\n"}
          </pre>
        </div>
        <div className="unit-compact" aria-hidden="true">
          <p><span className="dim">$ </span>systemctl status kushal.service</p>
          <p><span className="ok">●</span> <strong>kushal.service</strong></p>
          <p>2.5 yrs full-time + 8-mo co-op</p>
          <p className="flex gap-x-[1ch]"><span className="dim shrink-0">Loaded:</span><Dots items={["MS CS Northeastern", "4.0 GPA"]} /></p>
          <p><span className="dim">Active: </span><span className="ok">active (seeking)</span> <span className="spin" aria-hidden="true" /></p>
          <p><span className="dim">Location: </span>Boston, MA</p>
          {/* same row as the desktop panel; the list wraps under itself, as it does there */}
          <p className="flex gap-x-[1ch]"><span className="dim shrink-0">Stack:</span><Dots items={["Go", "Python", "Kubernetes", "Temporal", "AWS", "PostgreSQL"]} /></p>
          <p className="dim">CGroup: /roles</p>
          <div className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-[2ch]">
            <p><span className="dim">├─</span> RoonCyber.AI</p><p className="dim"><Dots items={["swe co-op", "2026"]} /></p>
            <p><span className="dim">├─</span> Pure Storage</p><p className="dim"><Dots items={["mts 2", "2023–24"]} /></p>
            <p><span className="dim">└─</span> Mercedes-Benz</p><p className="dim"><Dots items={["swe", "2022"]} /></p>
          </div>
        </div>
      </figure>
    </div>
  );
}
