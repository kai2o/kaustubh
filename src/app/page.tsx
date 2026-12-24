import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Chatbot } from "@/components/chatbot";
import { BackgroundScene } from "@/components/background-scene";

export default function Home() {
  return (
    <>
      <BackgroundScene />
      <main className="relative z-10 flex-1">
        <Navigation />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
      <Chatbot />
    </>
  );
}
