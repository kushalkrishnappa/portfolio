import Link from "next/link";
import type { BlogPostMeta } from "@/types";

/** Latest posts as an `ls -lt` listing: date · reading time · title. */
export default function Writing({ posts, total }: { posts: BlogPostMeta[]; total: number }) {
  if (posts.length === 0) {
    return (
      <p className="dim">
        $ ls -lt writing/ <span aria-hidden="true">—</span> nothing to list right now. <Link href="/blogs" className="accent">→ /blogs</Link>
      </p>
    );
  }
  return (
    <>
      <p className="dim">$ ls -lt writing/</p>
      <ul className="[&>li]:before:content-none">
        {posts.map((p) => (
          <li key={p.slug} className="flex flex-wrap gap-x-[2ch]">
            <time dateTime={p.date} className="dim w-[10ch] shrink-0">{p.date}</time>
            <span className="dim w-[12ch] shrink-0">{p.readingTime ?? ""}</span>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="hi basis-full sm:basis-0 sm:flex-1">
              {p.title}<span aria-hidden="true"> ↗</span>
            </a>
          </li>
        ))}
      </ul>
      {total > posts.length && (
        <p className="mt-[1lh]">
          <Link href="/blogs" className="accent">→ all {total} posts</Link> <span className="dim">(/blogs)</span>
        </p>
      )}
    </>
  );
}
