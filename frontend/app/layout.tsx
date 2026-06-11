import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sidinthewild.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Siddharth Singh — Sid in the Wild | Wildlife Photographer & Terai Expert",
    template: "%s | Sid in the Wild",
  },
  description:
    "Wildlife photographer, naturalist, and author documenting the untamed Terai Arc for over two decades. Join an expedition into the heart of Dudhwa, Pilibhit, Kishanpur and the Nepal Terai.",
  keywords: [
    "Siddharth Singh wildlife photographer",
    "Terai wildlife photography",
    "Dudhwa National Park safari",
    "Pilibhit tiger reserve expedition",
    "Sid in the Wild",
    "wildlife photography India",
    "Bengal tiger photography",
    "Terai Arc landscape",
    "Kishanpur sanctuary",
    "Nepal Terai wildlife tour",
    "wildlife author India",
  ],
  authors: [{ name: "Siddharth Singh", url: BASE_URL }],
  creator: "Siddharth Singh",
  publisher: "Sid in the Wild",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Sid in the Wild",
    title: "Siddharth Singh — Sid in the Wild | Wildlife Photographer & Terai Expert",
    description:
      "Two decades documenting the untamed Terai Arc. Wildlife photography, guided expeditions, and field journals from India's most secretive forests.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Siddharth Singh — Wildlife Photographer in the Terai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Siddharth Singh — Sid in the Wild",
    description:
      "Two decades in the Terai. Wildlife photographer, naturalist, and author. Join the expedition.",
    images: ["/og-image.jpg"],
    creator: "@sidinthewild",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: BASE_URL,
  },
  category: "photography",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${hanken.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-ink text-cream selection:bg-gold selection:text-ink">
        <Header />
        <div className="flex-grow">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
