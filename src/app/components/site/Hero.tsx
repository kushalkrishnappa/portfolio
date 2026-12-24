import FleetGame from "@/app/components/site/FleetGame";
import { profile } from "@/data/profile";
import { spans } from "./Skills";

export default function Hero() {
  const mail = `mailto:${profile.email}`;
  return (
    <section className="frame" id="top" aria-labelledby="name">
      <div className="hero">
        <div>
          <h1 id="name">
            {profile.name.split(" ").map((part) => <span key={part}>{part}</span>)}
          </h1>
          <p className="role">{profile.role}. Distributed systems and reliability at fleet scale.</p>
          <p className="lede">I cut testbed recovery across 9,000+ VMs from 5+ hours to about 10 minutes, and built alerting that neither duplicates nor drops. MS CS at Northeastern; open to full-time from May 2027.</p>
          <div className="ctas">
            <a className="btn red" href={mail}>Email me</a>
            <a className="btn" href="/files/KushalKrishnappa.pdf" download="KushalKrishnappa.pdf">Résumé ↓</a>
            {[...profile.socials].reverse().map((s) => <a key={s.name} className="btn" href={s.url}>{s.name}</a>)}
          </div>
        </div>
        {/* before the game in the DOM so phone focus order matches; CSS puts it under both columns on desktop */}
        <dl className="tblock">
          <div><dt>Looking for</dt><dd>Backend, platform, infra, SRE</dd></div>
          <div><dt>Available</dt><dd>Full-time from May&nbsp;2027</dd></div>
          <div><dt>Based in</dt><dd>Boston, MA</dd></div>
          <div><dt>Core stack</dt><dd className="list" id="chips">{spans(profile.chips)}</dd></div>
          <div className="wide"><dt>Email</dt><dd><a href={mail}>{profile.email}</a></dd></div>
        </dl>
        <figure className="hplate"><FleetGame /></figure>
      </div>
    </section>
  );
}
