import type { Metadata } from "next";
import GalleryClient from "./client";
import { client } from "@/lib/sanity";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sidinthewild.com";

export const metadata: Metadata = {
  title: "Wildlife Photography Portfolio — Terai Arc",
  description: "A curated portfolio of wildlife photography from the Terai Arc — Bengal tigers, Indian leopards, landscapes and birds, captured over two decades by Siddharth Singh.",
  alternates: { canonical: `${BASE_URL}/gallery` },
  openGraph: {
    title: "Wildlife Photography Portfolio — Sid in the Wild",
    description: "Bengal tigers, leopards, Terai landscapes and birds. Twenty years of field work in a single gallery.",
    url: `${BASE_URL}/gallery`,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

const galleryJsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Sid in the Wild — Wildlife Photography Portfolio",
  description: "Wildlife photography from the Terai Arc by Siddharth Singh — tigers, leopards, landscapes, and birds.",
  url: `${BASE_URL}/gallery`,
  author: { "@type": "Person", name: "Siddharth Singh" },
};

export default async function GalleryPage() {
  const query = `*[_type == "photo"] | order(_createdAt desc) {
    _id,
    caption,
    species,
    location,
    "src": image.asset->url,
    "category": species // we'll map species to categories loosely, or we could add a dedicated category field if we wanted. But the mockup uses species for category grouping sometimes. Let's map it.
  }`;

  let fetchedPhotos = [];
  try {
    fetchedPhotos = await client.fetch(query);
  } catch (error) {
    console.warn("Sanity fetch failed for gallery photos, using fallback");
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
      />
      <GalleryClient initialPhotos={fetchedPhotos} />
    </>
  );
}
