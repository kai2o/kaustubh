import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Section } from "@/components/ui/container";

export default function Home() {
  return (
    <main className="flex-1">
      <Navigation />
      <Hero />
      <Section padding="lg">
        <About />
      </Section>
      <Section padding="lg">
        <Skills />
      </Section>
      <Section padding="lg">
        <Projects />
      </Section>
      <Section padding="lg">
        <Contact />
      </Section>
      <Footer />
    </main>
  );
}
