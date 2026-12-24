import { Fragment } from "react";
import { profile } from "@/data/profile";
import ContactForm from "./ContactForm";

// Not imported from StatusBar: a "use client" module's exports arrive here as client references, not strings.
import { RESUME_HREF } from "@/app/components/tui/sections";

const LINKS = [
  { k: "email", label: profile.email, href: `mailto:${profile.email}` },
  ...profile.socials.map((s) => ({ k: s.name === "LinkedIn" ? "in" : "gh", label: s.handle, href: s.url })),
  { k: "cv", label: "KushalKrishnappa.pdf", href: RESUME_HREF },
];

/** Closing pitch, direct links, and the message form. */
export default function Contact() {
  return (
    <div className="grid gap-[2lh] xl:grid-cols-[2fr_3fr] xl:gap-x-[3ch]">
      <div className="flex flex-col gap-[1lh]">
        <p className="hi">
          Open to backend, platform, infra and SRE roles, full-time from May 2027.
          <span className="cursor" aria-hidden="true" />
        </p>
        <p>Building fleets, pipelines or <span className="whitespace-nowrap">multi-tenant</span> services that have to stay up? Let&apos;s talk.</p>
        <ul marker-="tree" aria-label="Direct links">
          {LINKS.map((l) => (
            <li key={l.k} className="not-last:pb-[2px] pointer-coarse:not-last:pb-[1lh]">{/* rows 24px+ apart (WCAG 2.5.8); on touch, room for 44px tap areas that don't overlap; padding keeps the tree line unbroken */}
              <span className="dim inline-block w-[6ch]">{l.k}</span>
              <a href={l.href} aria-label={l.label} className="hi inline-block max-w-[calc(100%-6ch)] align-top break-words pointer-coarse:py-[10.75px] pointer-coarse:-my-[10.75px]" {...(l.href.startsWith("http") || l.href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {/* break before @ or .pdf and after /, never mid-word */}
                {l.label.split(/(?=@)|(?<=\/)|(?=\.pdf$)/).map((part, i) => <Fragment key={i}>{i > 0 && <wbr />}{part}</Fragment>)}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ContactForm />
    </div>
  );
}
