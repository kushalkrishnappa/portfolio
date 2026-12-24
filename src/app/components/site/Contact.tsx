import { profile } from "@/data/profile";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="h-contact">
      <div>
        <h2 id="h-contact">Hiring for backend, platform or SRE? Let&apos;s talk.</h2>
        <p>I&apos;m looking for full-time backend, platform, infra or SRE work, starting May 2027.</p>
        <p className="email"><CopyEmail /></p>
        <p className="ctas">
          <a className="btn red" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn" href="/files/KushalKrishnappa.pdf" download="KushalKrishnappa.pdf">Résumé ↓</a>
          {profile.socials.map((s) => <a key={s.name} className="btn" href={s.url}>{s.name}</a>)}
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
