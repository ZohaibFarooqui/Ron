import { music, seo, site, socials } from "@/config/site";
import { MusicProvider } from "@/components/music/MusicProvider";
import { FloatingPlayer } from "@/components/music/FloatingPlayer";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Streaming } from "@/components/sections/Streaming";
import { Music } from "@/components/sections/Music";
import { Interests } from "@/components/sections/Interests";
import { Socials } from "@/components/sections/Socials";

// Structured data so search engines connect the site to the social profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: seo.title,
  url: site.url,
  mainEntity: {
    "@type": "Person",
    name: site.name,
    alternateName: site.firstName,
    description: seo.description,
    url: site.url,
    sameAs: socials.map((s) => s.url),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <MusicProvider trackId={music.spotifyTrackId}>
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Streaming />
          <Music />
          <Interests />
          <Socials />
        </main>
        <Footer />
        <FloatingPlayer label={music.floatingLabel} />
      </MusicProvider>
    </>
  );
}
