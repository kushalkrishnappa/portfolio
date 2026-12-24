import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Not found" };

/** 404 in the blueprint look. */
export default function NotFound() {
  return (
    <main id="main" className="wrap" style={{ display: "grid", minHeight: "100dvh", alignContent: "center", justifyItems: "start" }}>
      <p className="label">Error 404</p>
      <h1>Page not found</h1>
      <p style={{ marginBottom: 26 }}>There is nothing at this address.</p>
      <Link href="/" className="btn red">Back to the portfolio</Link>
    </main>
  );
}
