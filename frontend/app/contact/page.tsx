import type { Metadata } from "next";
import ContactClient from "./client";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sidinthewild.com";

export const metadata: Metadata = {
  title: "Contact — Enquire about Expeditions, Prints & Editorial",
  description:
    "Get in touch with Siddharth Singh for expedition bookings, fine art print enquiries, editorial commissions, and media requests.",
  alternates: { canonical: `${BASE_URL}/contact` },
  openGraph: {
    title: "Contact Siddharth Singh — Sid in the Wild",
    description:
      "Enquire about guided wildlife expeditions, fine art prints, or editorial commissions.",
    url: `${BASE_URL}/contact`,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Siddharth Singh",
  url: `${BASE_URL}/contact`,
  description:
    "Enquire about expeditions, fine art prints, or editorial commissions.",
  mainEntity: {
    "@type": "Person",
    name: "Siddharth Singh",
    email: "hello@siddharthsingh.in",
    jobTitle: "Wildlife Photographer & Naturalist",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lucknow",
      addressCountry: "IN",
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactClient />
    </>
  );
}
