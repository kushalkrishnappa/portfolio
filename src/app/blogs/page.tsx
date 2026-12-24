import type { Metadata } from "next";
import Link from "next/link";
import StatusBar from "@/app/components/tui/StatusBar";
import Pane from "@/app/components/tui/Pane";
import Writing from "@/app/components/tui/sections/Writing";
import Footer from "@/app/components/tui/sections/Footer";
import { getAllPosts } from "@/lib/blog";
import { alt, size } from "@/app/opengraph-image";

const DESCRIPTION = "Writing on distributed systems, infrastructure automation, and security.";

export const metadata: Metadata = {
  title: "Writing",
  description: DESCRIPTION,
  // a shared /blogs link otherwise previews as the home page (nested metadata objects replace, not merge)
  openGraph: { type: "website", url: "https://kushalkrishnappa.com/blogs", title: "Writing — Kushal Krishnappa", description: DESCRIPTION, siteName: "Kushal Krishnappa", locale: "en_US", images: [{ url: "/opengraph-image", ...size, alt }] },
  twitter: { card: "summary_large_image", title: "Writing — Kushal Krishnappa", description: DESCRIPTION, images: [{ url: "/opengraph-image", alt }] },
  // the posts live on the blog's own site; advertise its feeds so readers can subscribe from here
  alternates: {
    canonical: "./",
    types: {
      "application/rss+xml": [{ url: "https://kushalkrishnappa.github.io/blogs/rss.xml", title: "Kushal Krishnappa — Writing (RSS)" }],
      "application/atom+xml": [{ url: "https://kushalkrishnappa.github.io/blogs/atom.xml", title: "Kushal Krishnappa — Writing (Atom)" }],
    },
  },
};

/** /blogs — every post from the blog manifest; each links out to the post. */
export default async function BlogIndex() {
  const posts = await getAllPosts();
  return (
    <div className="flex min-h-dvh flex-col">
      <StatusBar />
      <main id="main" className="mx-auto flex w-full max-w-[120ch] flex-1 flex-col gap-[1lh] px-[1ch] py-[2lh]">
        <h1 className="sr-only">Writing by Kushal Krishnappa</h1>
        <Pane id="writing" title={`writing · ${posts.length} post${posts.length === 1 ? "" : "s"}`}>
          <Writing posts={posts} />
          <p className="mt-[1lh]"><Link href="/" className="accent pointer-coarse:py-[12px] pointer-coarse:-my-[12px]">cd ~</Link> <span className="dim">— back to the portfolio</span></p>
        </Pane>
      </main>
      <Footer />
    </div>
  );
}
