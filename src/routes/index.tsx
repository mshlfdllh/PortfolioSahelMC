import { createFileRoute } from "@tanstack/react-router";
import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Biography } from "@/components/site/biography";
import { Skills } from "@/components/site/skills";
import { Projects } from "@/components/site/projects";
import { Experience } from "@/components/site/experience";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { BackgroundTexture } from "@/components/site/decor";

const title = "PortfolioSahel";
const description =
  "Portfolio of M Sahel Fadillah, a Software Engineering student building modern web applications with React, Laravel and Flutter.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
      <BackgroundTexture />
      <Navbar />
      <main>
        <h1 className="sr-only">M Sahel Fadillah — Software Engineering Portfolio</h1>
        <Hero />
        <Biography />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
