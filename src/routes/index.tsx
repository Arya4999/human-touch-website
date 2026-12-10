import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Gallery } from "@/components/site/Gallery";
import { Events } from "@/components/site/Events";
import { TreasureMap } from "@/components/site/TreasureMap";
import { Crew } from "@/components/site/Crew";
import { Vault } from "@/components/site/Vault";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/useReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InnoTech Club — Where Technology Meets Adventure" },
      { name: "description", content: "Join the InnoTech Club crew: hackathons, workshops, student-built projects and the people behind them." },
      { property: "og:title", content: "InnoTech Club — Where Technology Meets Adventure" },
      { property: "og:description", content: "Hackathons, workshops, student-built projects and the crew behind them." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Events />
        <TreasureMap />
        <Crew />
        <Vault />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-left" />
    </div>
  );
}
