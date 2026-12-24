import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Not found" };

/** 404 — a shell error, in the site's TUI. */
export default function NotFound() {
  return (
    <main id="main" className="mx-auto grid min-h-dvh max-w-[80ch] place-items-center p-[1ch]">
      <section box-="round" className="pane w-full">
        <h1 className="pane-title"><span className="k">[404]</span> not found</h1>
        <p><span className="accent">$</span> cd <span className="hi">this-page</span></p>
        <p className="dim">cd: no such file or directory:{"\u00a0"}this-page</p>
        <p className="mt-[1lh]">
          <Link href="/" className="no-underline pointer-coarse:py-[12px] pointer-coarse:-my-[12px]"><span aria-hidden="true"><span className="accent underline decoration-[var(--foreground2)] underline-offset-[3px]">cd ~</span> <span className="dim">— </span></span><span className="dim">back to the portfolio</span></Link>
        </p>
      </section>
    </main>
  );
}
