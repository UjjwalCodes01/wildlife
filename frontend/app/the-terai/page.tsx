import type { Metadata } from "next";
import TeraiClient from "./client";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sidinthewild.com";

export const metadata: Metadata = {
  title: "The Terai — India's Most Biodiverse Ecosystem",
  description:
    "Explore the Terai Arc — Dudhwa, Pilibhit, Kishanpur, and the Nepal Terai. One ecosystem, no borders. Home to Bengal tigers, one-horned rhinos, and thousands of species.",
  alternates: { canonical: `${BASE_URL}/the-terai` },
  keywords: [
    "Terai ecosystem",
    "Dudhwa National Park",
    "Pilibhit Tiger Reserve",
    "Kishanpur wildlife sanctuary",
    "Nepal Terai wildlife",
    "Bengal tiger habitat India",
    "Terai Arc landscape",
  ],
  openGraph: {
    title: "The Terai — India's Most Biodiverse Ecosystem",
    description:
      "Explore the Terai Arc through the eyes of someone who has spent two decades in it.",
    url: `${BASE_URL}/the-terai`,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

const teraiJsonLd = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "The Terai Arc",
  description:
    "A vast stretch of sub-Himalayan grasslands, sal forests, and wetlands along the India-Nepal border, home to the Bengal tiger, one-horned rhinoceros, and a remarkable biodiversity.",
  geo: { "@type": "GeoCoordinates", latitude: 28.5, longitude: 80.5 },
  containsPlace: [
    { "@type": "Place", name: "Dudhwa National Park" },
    { "@type": "Place", name: "Pilibhit Tiger Reserve" },
    { "@type": "Place", name: "Kishanpur Wildlife Sanctuary" },
    { "@type": "Place", name: "Bardiya National Park" },
  ],
};

export default function TheTeraiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teraiJsonLd) }}
      />
      <TeraiClient />
    </>
  );
}
