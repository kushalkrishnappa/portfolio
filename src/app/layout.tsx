import type { Metadata, Viewport } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { profile } from "@/data/profile";
import { THEMES, DEFAULT_THEME } from "@/app/components/tui/themes";

// Self-hosted JetBrains Mono (OFL), variable weight. Google's build lacks the
// box-drawing and arrow glyphs the ASCII diagrams need; this subset keeps them.
const mono = localFont({
  src: "../assets/fonts/JetBrainsMono-var.woff2",
  variable: "--font-mono",
  weight: "400 700",
  display: "swap",
  // A monospace fallback keeps the character grid intact until the font lands (the default is scaled Arial).
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
  adjustFontFallback: false,
});

const SITE_URL = "https://kushalkrishnappa.com";
const SITE_TITLE = "Kushal Krishnappa — Backend & Platform Engineer";
const SITE_DESCRIPTION =
  "Backend & platform engineer: self-healing fleets, tenant isolation and alerting within a minute, in Go, Temporal and AWS. Open to full-time from May 2027.";

// Mobile browser chrome matches the status bar (Osmium --background1); StatusBar re-syncs it per theme.
export const viewport: Viewport = { themeColor: "#242336" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — Kushal Krishnappa",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Kushal Krishnappa",
    "backend engineer",
    "platform engineer",
    "distributed systems",
    "multi-tenancy",
    "reliability engineering",
    "site reliability",
    "Go",
    "Golang",
    "Kubernetes",
    "Temporal",
    "AWS",
    "infrastructure",
    "SRE",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  // Relative, so each page's canonical is its own URL (pages override as needed).
  alternates: {
    canonical: "./", // resolves per route
    // the posts live on the blog's own site; every page advertises its feeds, so a reader given just the domain finds them
    types: {
      "application/rss+xml": [{ url: "https://kushalkrishnappa.github.io/blogs/rss.xml", title: "Kushal Krishnappa — Writing (RSS)" }],
      "application/atom+xml": [{ url: "https://kushalkrishnappa.github.io/blogs/atom.xml", title: "Kushal Krishnappa — Writing (Atom)" }],
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: profile.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: [
      { url: '/kk.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/kk.svg', type: 'image/svg+xml' }
    ],
    shortcut: '/kk.ico',
    apple: '/kk-apple.png',
  },
};

// Theme gate: apply the saved WebTUI theme (and a saved keys-off, see KeysToggle) before first paint (no flash).
const themeGate = `(function(){try{var t=localStorage.getItem("theme");if(${JSON.stringify(THEMES.map((t) => t.id))}.indexOf(t)>-1)document.documentElement.setAttribute("data-webtui-theme",t);if(localStorage.getItem("keys")==="off")document.documentElement.setAttribute("data-keys","off");}catch(e){}})();`;

// JSON-LD Person structured data — sameAs points at the socials in profile.ts.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  jobTitle: "Backend & Platform Engineer",
  email: `mailto:${profile.email}`,
  sameAs: profile.socials.map((s) => s.url),
  address: { "@type": "PostalAddress", addressLocality: "Boston", addressRegion: "MA", addressCountry: "US" },
  alumniOf: ["Northeastern University", "PES University"].map((name) => ({ "@type": "CollegeOrUniversity", name })),
  knowsAbout: profile.chips,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-webtui-theme={DEFAULT_THEME} className={mono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeGate }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip">skip to content</a>
        {children}
      </body>
    </html>
  );
}
