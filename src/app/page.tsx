import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Candles from "@/components/Candles";
import WandCursor from "@/components/WandCursor";
import { experience, profile, skills } from "@/lib/data";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: { "@type": "PostalAddress", addressCountry: profile.location },
  url: profile.linkedin,
  sameAs: [profile.github, profile.linkedin],
  description: profile.summary,
  worksFor: { "@type": "Organization", name: profile.company },
  knowsAbout: skills.flatMap((group) => [...group.items]),
  alumniOf: experience.map((job) => ({
    "@type": "Organization",
    name: job.company,
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Candles />
      <WandCursor />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
