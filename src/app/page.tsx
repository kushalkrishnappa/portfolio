import StatusBar from "@/app/components/tui/StatusBar";
import Pane from "@/app/components/tui/Pane";
import Hero from "@/app/components/tui/sections/Hero";
import Impact from "@/app/components/tui/sections/Impact";
import Experience from "@/app/components/tui/sections/Experience";
import CaseStudies from "@/app/components/tui/sections/CaseStudies";
import Stack from "@/app/components/tui/sections/Stack";
import Education from "@/app/components/tui/sections/Education";
import Writing from "@/app/components/tui/sections/Writing";
import Contact from "@/app/components/tui/sections/Contact";
import Footer from "@/app/components/tui/sections/Footer";
import { getAllPosts } from "@/lib/blog";

export default async function Home() {
  // getAllPosts returns [] when the manifest is empty or unreachable.
  const posts = await getAllPosts();
  return (
    <>
      <StatusBar />
      <main id="main" className="mx-auto flex max-w-[120ch] flex-col gap-[1lh] px-[1ch] py-[2lh]">
        <Pane id="about" n={1} title="about"><Hero /></Pane>
        <Pane id="impact" n={2} title="impact"><Impact /></Pane>
        <Pane id="work" n={3} title="experience"><Experience /></Pane>
        <Pane id="projects" n={4} title="case studies"><CaseStudies /></Pane>
        <Pane id="stack" n={5} title="stack"><Stack /></Pane>
        <Pane id="education" n={6} title="education · research · certs"><Education /></Pane>
        <Pane id="writing" n={7} title="writing"><Writing posts={posts.slice(0, 5)} total={posts.length} /></Pane>
        <Pane id="contact" n={8} title="contact"><Contact /></Pane>
      </main>
      <Footer />
    </>
  );
}
