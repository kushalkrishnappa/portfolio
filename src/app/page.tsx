import StatusBar from "@/app/components/tui/StatusBar";
import Pane from "@/app/components/tui/Pane";
import Hero from "@/app/components/tui/sections/Hero";
import Impact from "@/app/components/tui/sections/Impact";
import Experience from "@/app/components/tui/sections/Experience";
import CaseStudies from "@/app/components/tui/sections/CaseStudies";
import Stack from "@/app/components/tui/sections/Stack";
import Education from "@/app/components/tui/sections/Education";
import Contact from "@/app/components/tui/sections/Contact";
import Footer from "@/app/components/tui/sections/Footer";

// shortcut: one post lives as a write-up link on its project; bring back <Writing> (and its SECTIONS entry) at ~3 posts.
export default function Home() {
  return (
    <>
      <StatusBar />
      <main id="main" className="mx-auto flex max-w-[120ch] flex-col gap-[2.5lh] px-[1ch] py-[2lh]">
        <Pane id="about" n={1} title="about" heading={false}><Hero /></Pane>
        <Pane id="impact" n={2} title="impact"><Impact /></Pane>
        <Pane id="work" alias="experience" n={3} title="experience"><Experience /></Pane>
        <Pane id="projects" n={4} title="case studies"><CaseStudies /></Pane>
        <Pane id="stack" alias="skills" n={5} title="stack"><Stack /></Pane>
        <Pane id="education" n={6} title="education"><Education /></Pane>
        <Pane id="contact" n={7} title="contact"><Contact /></Pane>
      </main>
      <Footer />
    </>
  );
}
