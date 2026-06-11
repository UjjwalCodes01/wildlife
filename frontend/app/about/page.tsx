import type { Metadata } from "next";
import AboutPageClient from "./client";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sidinthewild.com";

export const metadata: Metadata = {
  title: "About Siddharth Singh — Wildlife Photographer & Terai Naturalist",
  description:
    "The story of Siddharth Singh — two decades tracking tigers, leopards, and rhinos through the Terai Arc. Wildlife photographer, author of three field journals, and specialist in India's grassland ecosystems.",
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    title: "About Siddharth Singh — Wildlife Photographer",
    description:
      "Two decades tracking the Terai's most elusive species. Read the story behind the camera.",
    url: `${BASE_URL}/about`,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Siddharth Singh",
    url: `${BASE_URL}/about`,
    jobTitle: "Wildlife Photographer & Naturalist",
    description:
      "Wildlife photographer and author with over twenty years documenting the Terai Arc ecosystem.",
    hasOccupation: {
      "@type": "Occupation",
      name: "Wildlife Photographer",
      occupationLocation: { "@type": "Country", name: "India" },
    },
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutPageClient />
    </>
  );
}
