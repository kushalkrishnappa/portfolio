import type { BlogPostMeta } from "@/types";
import Dots from "../Dots";

/** Posts as an `ls -lt` listing: date · reading time · title, then the summary and tags under the title. */
export default function Writing({ posts }: { posts: BlogPostMeta[] }) {
  if (posts.length === 0) {
    return (
      <p className="dim">
        <span aria-hidden="true">$ ls -lt writing/ — </span>nothing to list right now.
      </p>
    );
  }
  return (
    <>
      <p className="dim" aria-hidden="true">$ ls -lt writing/</p>
      <ul className="[&>li]:before:content-none">
        {posts.map((p) => (
          <li key={p.slug} className="flex flex-wrap gap-x-[2ch] [&+li]:mt-[1lh]">
            <time dateTime={p.date} className="dim w-[10ch] shrink-0">{p.date}</time>
            <span className="dim w-[12ch] shrink-0">{p.readingTime ?? ""}</span>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="hi basis-full text-balance sm:basis-0 sm:flex-1">
              {p.title}<span aria-hidden="true"> ↗</span>
            </a>
            {/* 26ch = date 10 + gap 2 + reading time 12 + gap 2: lines up under the title */}
            {p.summary && <p className="basis-full mt-[.25lh] max-w-[80ch] sm:pl-[26ch] sm:max-w-[106ch]">{p.summary}</p>}
            {p.tags.length > 0 && <p className="basis-full mt-[.25lh] dim sm:pl-[26ch]"><span className="sr-only">Tags: </span><Dots items={p.tags.map((t) => `#${t}`)} /></p>}
          </li>
        ))}
      </ul>
    </>
  );
}
