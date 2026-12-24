import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/app/components/site/Header";
import Footer from "@/app/components/site/Footer";
import { getAllPosts } from "@/lib/blog";
import "./blogs.css";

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
      <Header />
      <main id="main" className="wrap blogs">
        <div className="head">
          <p className="label">{`${posts.length} post${posts.length === 1 ? "" : "s"}`}</p>
          <h1>Writing</h1>
          <p>{DESCRIPTION}</p>
        </div>
        {posts.length === 0 ? (
          <p className="ctx">Nothing to list right now.</p>
        ) : (
          <ul>
            {posts.map((p) => (
              <li key={p.slug} className="card">
                <p className="label">
                  <time dateTime={p.date}>{p.date}</time>
                  {p.readingTime && ` · ${p.readingTime}`}
                </p>
                <h2>
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.title}<span aria-hidden="true"> ↗</span>
                  </a>
                </h2>
                {p.summary && <p>{p.summary}</p>}
                {p.tags.length > 0 && (
                  <p className="tags list">
                    <span className="sr">Tags: </span>
                    {p.tags.map((t) => <span key={t}>#{t}</span>)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
        <p><Link href="/" className="btn">← Back to the portfolio</Link></p>
      </main>
      <Footer />
    </>
  );
}
