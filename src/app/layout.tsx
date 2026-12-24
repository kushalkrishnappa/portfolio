import type { Metadata, Viewport } from "next";
import "./globals.css";
import { IBM_Plex_Mono, IBM_Plex_Serif } from "next/font/google";
import { profile } from "@/data/profile";
import { MotionProvider } from "@/app/components/site/motion";

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
  // The default metric fallback is scaled Arial; globals.css falls back to monospace instead.
  adjustFontFallback: false,
});
const serif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-plex-serif",
  display: "swap",
  // Plex ships no → (U+2192); without the metric fallback the stack reaches Georgia for it, as the mock does.
  adjustFontFallback: false,
});

const SITE_URL = "https://kushalkrishnappa.com";
const SITE_TITLE = "Kushal Krishnappa — Backend & Platform Engineer";
const SITE_DESCRIPTION =
  "Kushal Krishnappa, backend & platform engineer: self-healing fleets, tenant isolation and alerting within a minute, in Go, Temporal and AWS. Open to full-time roles from May 2027.";

// Mobile browser chrome matches the paper.
export const viewport: Viewport = { themeColor: "#f6f1e6" };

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
    canonical: "./",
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
    <html lang="en" className={`${mono.variable} ${serif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
