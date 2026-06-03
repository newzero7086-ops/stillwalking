import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Concept from "@/components/Concept";
import Features from "@/components/Features";
import Vocabulary from "@/components/Vocabulary";
import Workflow from "@/components/Workflow";
import Roadmap from "@/components/Roadmap";
import TechStack from "@/components/TechStack";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Concept />
      <Features />
      <Vocabulary />
      <Workflow />
      <Roadmap />
      <TechStack />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
