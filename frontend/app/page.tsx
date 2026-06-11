import type { Metadata } from "next";
import WildHero from "@/components/WildHero";
import JourneySection from "@/components/home/JourneySection";
import ExpeditionsSection from "@/components/home/ExpeditionsSection";
import GalleryTeaserSection from "@/components/home/GalleryTeaserSection";
import FieldNotesSection from "@/components/home/FieldNotesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import TeraiCtaSection from "@/components/home/TeraiCtaSection";
import PublicationsSection from "@/components/home/PublicationsSection";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sidinthewild.com";

export const metadata: Metadata = {
  title: "Siddharth Singh — Sid in the Wild | Wildlife Photographer & Terai Expert",
  description:
    "Wildlife photographer, naturalist, and author documenting the untamed Terai Arc for over two decades. Guided expeditions into Dudhwa, Pilibhit, Kishanpur and Nepal Terai.",
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: "Siddharth Singh — Sid in the Wild",
    description:
      "Two decades in the Terai. Join an expedition into India's most secretive forests.",
    url: BASE_URL,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

// JSON-LD: Person + WebSite
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Siddharth Singh",
  url: BASE_URL,
  sameAs: [
    "https://instagram.com/sidinthewild",
    "https://twitter.com/sidinthewild",
  ],
  jobTitle: "Wildlife Photographer & Naturalist",
  description:
    "Wildlife photographer, naturalist, and author with over two decades documenting the flora and fauna of the Terai Arc.",
  knowsAbout: [
    "Wildlife Photography",
    "Terai Ecosystem",
    "Bengal Tiger",
    "Dudhwa National Park",
    "Pilibhit Tiger Reserve",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Sid in the Wild",
  url: BASE_URL,
  description:
    "Wildlife photography, guided expeditions, and field journals from the Terai Arc.",
  author: { "@type": "Person", name: "Siddharth Singh" },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${BASE_URL}/gallery?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <main className="flex flex-col min-h-screen bg-ink selection:bg-gold selection:text-ink overflow-x-hidden">
        <WildHero />
        <JourneySection />
        <ExpeditionsSection />
        <GalleryTeaserSection />
        <TeraiCtaSection />
        <FieldNotesSection />
        <TestimonialsSection />
        <PublicationsSection />
      </main>
    </>
  );
}
