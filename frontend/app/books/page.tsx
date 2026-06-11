import type { Metadata } from "next";
import BooksClient from "./client";
import { client } from "@/lib/sanity";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sidinthewild.com";

// SEO metadata remains static or we can fetch a specific SEO document, but static is fine for the main books page index.
export const metadata: Metadata = {
  title: "Field Notes & Journals — Wildlife Books by Siddharth Singh",
  description: "Field journals documenting the Terai Arc across two decades. The Tarai Journal, Ghosts of the Swamp, and Beyond Borders — essential reading for naturalists and wildlife enthusiasts.",
  alternates: { canonical: `${BASE_URL}/books` },
  openGraph: {
    title: "Field Notes & Journals by Siddharth Singh",
    description: "Three volumes of field observations from the Terai's most elusive habitats.",
    url: `${BASE_URL}/books`,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

const booksJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Books by Siddharth Singh",
  url: `${BASE_URL}/books`,
  itemListElement: [
    {
      "@type": "Book",
      position: 1,
      name: "The Tarai Journal",
      author: { "@type": "Person", name: "Siddharth Singh" },
      datePublished: "2015",
      description: "Field notes from 2004 to 2014, chronicling the early days of documenting Dudhwa and Pilibhit.",
      url: `${BASE_URL}/books/tarai-journal`,
    },
    {
      "@type": "Book",
      position: 2,
      name: "Ghosts of the Swamp",
      author: { "@type": "Person", name: "Siddharth Singh" },
      datePublished: "2019",
      description: "A study on the behavioral adaptations of tigers living in the marshlands of Pilibhit.",
      url: `${BASE_URL}/books/swamp-tigers`,
    },
    {
      "@type": "Book",
      position: 3,
      name: "Beyond Borders",
      author: { "@type": "Person", name: "Siddharth Singh" },
      datePublished: "2023",
      description: "An exploration of how wildlife navigates the political boundaries of the Nepal-India Terai.",
      url: `${BASE_URL}/books/beyond-borders`,
    },
  ],
};

export default async function BooksPage() {
  const query = `*[_type == "book"] | order(year asc) {
    _id,
    title,
    "id": slug.current,
    subtitle,
    year,
    "description": synopsis,
    "cover": coverImage.asset->url,
    excerpt,
    buyLinks
  }`;
  
  let fetchedBooks = [];
  try {
    fetchedBooks = await client.fetch(query);
  } catch (error) {
    console.warn("Sanity fetch failed for books, using fallback");
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(booksJsonLd) }}
      />
      <BooksClient initialBooks={fetchedBooks} />
    </>
  );
}
