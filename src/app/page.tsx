import Header from "@/app/components/site/Header";
import Hero from "@/app/components/site/Hero";
import Impact from "@/app/components/site/Impact";
import Work from "@/app/components/site/Work";
import Experience from "@/app/components/site/Experience";
import Skills from "@/app/components/site/Skills";
import Education from "@/app/components/site/Education";
import AlsoBuilt from "@/app/components/site/AlsoBuilt";
import Contact from "@/app/components/site/Contact";
import Footer from "@/app/components/site/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="wrap">
        <Hero />
        <Impact />
        <Work />
        <Experience />
        <Skills />
        <Education />
        <AlsoBuilt />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
