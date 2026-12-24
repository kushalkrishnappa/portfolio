import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      // The OG card is also embedded by URL in the email signature. Next serves
      // metadata images as immutable for a year, which would freeze Gmail's
      // proxied copy; an hour lets a redesign reach the signature.
      {
        source: "/opengraph-image",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, must-revalidate" }],
      },
      // No framing by other sites (the contact form can't be clickjacked); /embed exists to be framed.
      {
        source: "/:path((?!embed(?:/|$)).*)",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // The listing moved from /blog to /blogs; keep old links working.
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/blog/:slug*", destination: "/blogs", permanent: true },
      // pre-2026-12 pages, now sections of the home page; old résumé/LinkedIn links still point here
      { source: "/experience", destination: "/#work", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      // tools that skip the <link rel=icon> tags (bookmarks, feed readers, logs) still ask for /favicon.ico
      { source: "/favicon.ico", destination: "/kk.ico", permanent: true },
      // the URLs people type by hand; temporary, so the PDF can move without stale browser caches
      { source: "/:p(resume|resume\\.pdf|cv|cv\\.pdf)", destination: "/files/KushalKrishnappa.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
