import { CommandPaletteLoader } from "@/components/CommandPaletteLoader";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { site } from "@/data/content";

// Structured data so search engines can tie this page to a person and their profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.hero.fullName,
  url: site.url,
  image: `${site.url}/opengraph-image`,
  jobTitle: site.hero.role,
  email: `mailto:${site.contact.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Presidency University, Bengaluru" },
  sameAs: site.socials.map((social) => social.href),
  knowsAbout: site.skills[0].items.map((skill) => skill.name),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so no string in the data can close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Contact />
      </main>
      <CommandPaletteLoader />
    </>
  );
}
