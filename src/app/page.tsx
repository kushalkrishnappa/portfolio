import StatusBar from "@/app/components/tui/StatusBar";
import Pane from "@/app/components/tui/Pane";
import { getAllPosts } from "@/lib/blog";

export default async function Home() {
  // getAllPosts returns [] when the manifest is empty or unreachable.
  const posts = await getAllPosts();
  return (
    <>
      <StatusBar />
      <main className="mx-auto flex max-w-[110ch] flex-col gap-[1lh] px-[1ch] py-[2lh]">
        <Pane id="about" n={1} title="whoami"><p>hero — {posts.length} posts</p></Pane>
        <Pane id="impact" n={2} title="impact"><p>…</p></Pane>
      </main>
    </>
  );
}
