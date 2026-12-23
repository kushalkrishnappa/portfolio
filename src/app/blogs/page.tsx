import type { Metadata } from "next";
import Link from "next/link";
import StatusBar from "@/app/components/tui/StatusBar";
import Pane from "@/app/components/tui/Pane";
import Writing from "@/app/components/tui/sections/Writing";
import Footer from "@/app/components/tui/sections/Footer";
import { getAllPosts } from "@/lib/blog";

const DESCRIPTION = "Writing on distributed systems, infrastructure automation, and security.";

export const metadata: Metadata = {
  title: "Writing",
  description: DESCRIPTION,
};

/** /blogs — every post from the blog manifest; each links out to the post. */
export default async function BlogIndex() {
  const posts = await getAllPosts();
  return (
    <>
      <StatusBar />
      <main id="main" className="mx-auto flex max-w-[120ch] flex-col gap-[1lh] px-[1ch] py-[2lh]">
        <h1 className="sr-only">Writing — {DESCRIPTION}</h1>
        <Pane id="writing" title={`writing · ${posts.length} posts`}>
          <Writing posts={posts} total={posts.length} />
          <p className="mt-[1lh]"><Link href="/" className="accent">cd ~</Link> <span className="dim">— back to the portfolio</span></p>
        </Pane>
      </main>
      <Footer />
    </>
  );
}
