import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <footer className="border-t border-[#1f1f1f] py-8 text-center text-[#94a3b8] text-sm">
        <p>© {new Date().getFullYear()} Zaid Muslim. Built with Next.js & Tailwind CSS.</p>
      </footer>
    </main>
  );
}
