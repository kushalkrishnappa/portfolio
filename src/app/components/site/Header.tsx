"use client";

import { profile } from "@/data/profile";
import { usePathname } from "next/navigation";
import { useMotion } from "./motion";

export default function Header() {
  const { paused, reduce, toggle } = useMotion();
  const label = paused ? "Play motion" : "Pause motion";
  // section anchors live on the home page; elsewhere they lead back to it, and nothing moves to pause
  const home = usePathname() === "/", at = home ? "" : "/";
  return (
    <header>
      <nav aria-label="Sections">
        <a className="home" href={`${at}#top`}><b>{profile.name}</b></a>
        <span className="sp" />
        <a href={`${at}#work`}>Work</a>
        <a href={`${at}#experience`}>Experience</a>
        <a href={`${at}#skills`}>Skills</a>
        <a href={`${at}#contact`}>Contact</a>
        <a href="/files/KushalKrishnappa.pdf" download="KushalKrishnappa.pdf"><b>Résumé ↓</b></a>
        <a className="cta" href={`mailto:${profile.email}`}>Email me</a>
        <button id="pause" type="button" aria-label={label} onClick={toggle} hidden={reduce || !home}>
          <span className="ic" aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
          <span className="tx">{label}</span>
        </button>
      </nav>
    </header>
  );
}
