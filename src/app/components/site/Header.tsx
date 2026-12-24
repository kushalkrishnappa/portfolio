"use client";

import { profile } from "@/data/profile";
import { useMotion } from "./motion";

export default function Header() {
  const { paused, reduce, toggle } = useMotion();
  const label = paused ? "Play motion" : "Pause motion";
  return (
    <header>
      <nav aria-label="Sections">
        <a className="home" href="#top"><b>{profile.name}</b></a>
        <span className="sp" />
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
        <a href="/files/KushalKrishnappa.pdf" download="KushalKrishnappa.pdf"><b>Résumé ↓</b></a>
        <a className="cta" href={`mailto:${profile.email}`}>Email me</a>
        <button id="pause" type="button" aria-label={label} onClick={toggle} hidden={reduce}>
          <span className="ic" aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
          <span className="tx">{label}</span>
        </button>
      </nav>
    </header>
  );
}
