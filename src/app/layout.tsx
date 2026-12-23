import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { profile } from "@/data/profile";
import { THEMES, DEFAULT_THEME } from "@/app/components/tui/themes";

// Self-hosted JetBrains Mono (OFL), variable weight. Google's build lacks the
// box-drawing and arrow glyphs the ASCII diagrams need; this subset keeps them.
const mono = localFont({
  src: "../assets/fonts/JetBrainsMono-var.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
});

const SITE_URL = "https://kushalkrishnappa.com";
const SITE_TITLE = "Kushal Krishnappa — Backend & Platform Engineer";
const SITE_DESCRIPTION =
  "Kushal Krishnappa — backend & platform engineer building distributed systems, multi-tenant isolation, and reliability at scale with Go, Kubernetes, Temporal, and AWS.";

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
  alternates: {
    canonical: SITE_URL,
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
    apple: '/kk.svg',
  },
};

// Theme gate: apply the saved WebTUI theme before first paint (no flash).
const themeGate = `(function(){try{var t=localStorage.getItem("theme");if(${JSON.stringify(THEMES.map((t) => t.id))}.indexOf(t)>-1)document.documentElement.setAttribute("data-webtui-theme",t);}catch(e){}})();`;

// JSON-LD Person structured data — sameAs points at the socials in profile.ts.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  jobTitle: "Backend & Platform Engineer",
  email: `mailto:${profile.email}`,
  sameAs: profile.socials.map((s) => s.url),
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
        <link rel="icon" href="/kk.ico" sizes="32x32" />
        <link rel="icon" href="/kk.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/kk.ico" />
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
