import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Section, Container } from "@/components/ui/container";

export default function Home() {
  return (
    <main className="flex-1">
      <Navigation />
      <Hero />
      <Section padding="lg">
        <Container>
          <About />
        </Container>
      </Section>
      <Section padding="lg">
        <Container>
          <Skills />
        </Container>
      </Section>
      <Section padding="lg">
        <Container>
          <Projects />
        </Container>
      </Section>
      <Section padding="lg">
        <Container>
          <Contact />
        </Container>
      </Section>
      <Footer />
    </main>
  );
}
