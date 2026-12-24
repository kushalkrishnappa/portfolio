import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import FleetGame from "@/app/components/tui/sections/FleetGame";
import { RESUME_HREF } from "@/app/components/tui/sections";
import "./Hero.css";

const social = (name: string) => profile.socials.find((s) => s.name === name)!.url;
const line = (i: number) => ({ "--i": i }) as CSSProperties;

/** whoami pane: left = name, pitch, proof, actions; right = the fleet reconciler game. */
export default function Hero() {
  return (
    <div className="boot grid gap-x-[4ch] gap-y-[1lh] lg:grid-cols-[minmax(0,1fr)_auto]">
      <div className="flex min-w-0 flex-col gap-[1lh]">
        <p className="dim" style={line(0)} aria-hidden="true">
          <span className="accent">$</span> <span className="boot-type">whoami</span>
        </p>

        <h1 className="text-[clamp(1.9rem,8.5vw,3.75rem)] leading-[1.05] tracking-tight text-[var(--foreground0)]">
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
            résumé ↓
          </a>
          <a is-="button" box-="round" href={`mailto:${profile.email}`} className="no-underline">email</a>
          <a is-="button" box-="round" href={social("GitHub")} target="_blank" rel="noopener noreferrer" className="no-underline">github ↗</a>
          <a is-="button" box-="round" href={social("LinkedIn")} target="_blank" rel="noopener noreferrer" className="no-underline">linkedin ↗</a>
        </nav>
      </div>

      <div style={line(6)} className="mx-auto w-full min-w-0 max-w-[28rem] lg:mx-0 lg:w-[clamp(20rem,34vw,30rem)] lg:max-w-none lg:self-center">
        <FleetGame />
      </div>
    </div>
  );
}
