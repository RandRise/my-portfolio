import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Navbar from "@/components/Navbar";
import Footer from "@/sections/Footer";
export default function Home() {
  return (
    <main className="overflow-x-hidden bg-black text-white">
      <Navbar />

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Footer />
    </main>
  )
}