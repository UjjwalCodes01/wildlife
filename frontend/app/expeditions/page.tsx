import type { Metadata } from "next";
import ExpeditionsClient from "./client";
import { client } from "@/lib/sanity";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sidinthewild.com";

export const metadata: Metadata = {
  title: "Wildlife Expeditions — Terai Arc, India & Nepal",
  description: "Join a guided wildlife expedition into Dudhwa, Pilibhit, Kishanpur, or the Nepal Terai. Small groups, expert naturalist guidance by Siddharth Singh. Limited spots available.",
  alternates: { canonical: `${BASE_URL}/expeditions` },
  keywords: [
    "wildlife expedition India", "Dudhwa safari", "Pilibhit tiger safari",
    "Nepal Terai tour", "guided wildlife photography tour",
    "Kishanpur wildlife tour", "Terai wildlife expedition",
  ],
  openGraph: {
    title: "Wildlife Expeditions — Sid in the Wild",
    description: "Guided wildlife expeditions into the Terai Arc. Limited to six guests per trip.",
    url: `${BASE_URL}/expeditions`,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

const expeditionsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Wildlife Expeditions by Siddharth Singh",
  description: "Guided wildlife expeditions into the Terai Arc — Dudhwa, Pilibhit, Kishanpur and Nepal.",
  url: `${BASE_URL}/expeditions`,
  itemListElement: [
    {
      "@type": "TouristTrip",
      position: 1,
      name: "Dudhwa Safari — Winter 2026",
      description: "Track the elusive Bengal tigers through dense fog and sal forests in small, intimate groups.",
      url: `${BASE_URL}/expeditions/dudhwa-winter-26`,
      touristType: "Wildlife Photographer",
      availableLanguage: "English",
    },
    {
      "@type": "TouristTrip",
      position: 2,
      name: "Pilibhit Swamp Tigers — Spring 2026",
      description: "Explore the wetlands where tigers have adapted to an amphibious existence.",
      url: `${BASE_URL}/expeditions/pilibhit-spring-26`,
      touristType: "Wildlife Photographer",
    },
    {
      "@type": "TouristTrip",
      position: 3,
      name: "Nepal Terai — Autumn 2026",
      description: "Cross the border into the pristine rhino habitat of Nepal's Chitwan and Bardiya.",
      url: `${BASE_URL}/expeditions/nepal-autumn-26`,
      touristType: "Wildlife Photographer",
    },
  ],
};

export default async function ExpeditionsPage() {
  const query = `*[_type == "expedition"] | order(startDate asc) {
    _id,
    "id": slug.current,
    title,
    season,
    description,
    "image": heroImage.asset->url,
    "spots": seatsLeft,
    "totalSpots": seatsTotal
  }`;

  let fetchedExpeditions = [];
  try {
    fetchedExpeditions = await client.fetch(query);
  } catch (error) {
    console.warn("Sanity fetch failed for expeditions, using fallback");
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(expeditionsJsonLd) }}
      />
      <ExpeditionsClient initialExpeditions={fetchedExpeditions} />
    </>
  );
}
