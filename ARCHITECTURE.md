# ARCHITECTURE.md

Technical architecture for the **Siddharth Singh / Sid in the Wild** website.
Read alongside `CLAUDE.md` (which holds brand, positioning, and content rules).

---

## 1. Recommended stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | SSG/ISR for speed + SEO; great image handling; one codebase for pages, blog, and API routes. |
| Styling | **Tailwind CSS** + CSS variables for the brand palette | Fast, consistent, mobile-first. Tokens live in one place. |
| Content | **Sanity** (headless CMS) | Image-heavy + structured content (expeditions, books, gallery). Siddharth edits content without touching code. |
| Hosting | **Vercel** | Native Next.js host, global CDN, preview deploys, cheap at this scale. |
| Images | **next/image** + Sanity CDN | Auto responsive `srcset`, WebP/AVIF, lazy-load. Critical for a photo site. |
| Forms | **Resend / Formspree** (email) or Sanity-backed | Enquiry form → email to Siddharth + optional stored lead. |
| Analytics | **Vercel Analytics + Google Search Console** | Traffic + SEO monitoring. |

**Alternatives if non-technical editing is the priority:** WordPress (Elementor) — same approach the reference sites use, easier for a non-dev to run, but slower and less premium-feeling. Recommend Next.js + Sanity unless the owner insists on WordPress.

---

## 2. Rendering strategy

- **Static (SSG)** for stable pages: Home, About, The Terai, Contact.
- **ISR (revalidate)** for CMS-driven lists: Expeditions, Books, Gallery, Blog — so new content appears without a full redeploy.
- **Client-side** only for interactive bits: enquiry form, gallery lightbox, filters.

Goal: every page ships as fast static HTML; the CMS hydrates content at build/revalidate time.

---

## 3. Site map & routing

```
/                         Home
/about                    The story, books, credentials
/the-terai                Terai as one ecosystem (overview)
/the-terai/[slug]         Individual area: dudhwa, pilibhit, kishanpur, nepal-terai
/expeditions              All trips (list + filter by destination/season)
/expeditions/[slug]       Single expedition: itinerary, dates, enquire
/books                    Field Notes / legacy literature (list)
/books/[slug]             Single book: synopsis, buy links
/gallery                  Portfolio grid + lightbox
/blog                     Articles (SEO engine)
/blog/[slug]              Single article
/contact                  Enquiry form + details
/privacy, /terms          Legal
```

Dynamic routes (`[slug]`) are generated from CMS content via `generateStaticParams`.

---

## 4. Content model (Sanity schemas)

```
Expedition
  title, slug, destination(ref), heroImage, gallery[],
  startDate, endDate, seatsTotal, seatsLeft, priceNote,
  itinerary[] (day, title, body), inclusions[], difficulty, body(rich text)

Destination            // the Terai areas
  name, slug, region(India/Nepal), heroImage, gallery[],
  summary, species[], bestSeason, body

Book
  title, slug, coverImage, year, category, synopsis, buyLinks[] (label,url)

Photo                  // gallery
  image, caption, species, location, tags[], featured(bool), orientation

BlogPost
  title, slug, coverImage, excerpt, body(rich text), publishedAt,
  author, tags[], seo(title,description)

Testimonial
  quote, authorName, authorLocation, expedition(ref optional), rating

Publication            // press / "10,000+ publications" proof
  name, logo, type(magazine/award/feature), url, year

SiteSettings (singleton)
  brandName, tagline, contactEmail, phone, socials[], heroVideo, pressList[]
```

Reusable objects: `seo`, `image+alt`, `link`. Every image field **must** carry alt text (species + location) for SEO/accessibility.

---

## 5. Component architecture

```
components/
  layout/      Header (sticky, scroll-state), Footer, MobileNav, Container
  hero/        HeroVideo, HeroImage, ScrollCue
  cards/       ExpeditionCard, BookCard, DestinationCard, BlogCard
  gallery/     MasonryGrid, Lightbox, PhotoCaption
  sections/    Marquee, StatsCounter, Testimonial, PressStrip, CTASection
  forms/       EnquiryForm, NewsletterForm, FormField
  ui/          Button, Eyebrow, SectionHeading, Badge, Reveal(scroll-animate)
  seo/         Seo (meta/OG), JsonLd (structured data)
```

Pages compose sections; sections compose cards/ui. Keep one source of truth for the palette and type scale in `globals.css` / Tailwind config.

---

## 6. Data & request flow

```
Build / Revalidate
  Sanity (GROQ query) ──▶ Next.js (SSG/ISR) ──▶ static HTML + JSON ──▶ Vercel CDN ──▶ User

Enquiry form (runtime)
  User ──▶ /api/enquiry (validate) ──▶ Email service (Resend) ──▶ Siddharth's inbox
                                   └▶ (optional) store lead in Sanity/DB

Images
  Sanity CDN ──▶ next/image (resize, WebP/AVIF, lazy) ──▶ User
```

---

## 7. Folder structure (Next.js App Router)

```
/app
  /(site)/page.tsx                Home
  /about/page.tsx
  /the-terai/page.tsx
  /the-terai/[slug]/page.tsx
  /expeditions/page.tsx
  /expeditions/[slug]/page.tsx
  /books/page.tsx
  /books/[slug]/page.tsx
  /gallery/page.tsx
  /blog/page.tsx
  /blog/[slug]/page.tsx
  /contact/page.tsx
  /api/enquiry/route.ts
  layout.tsx, globals.css, sitemap.ts, robots.ts
/components        (see §5)
/lib              sanity client, GROQ queries, helpers
/sanity           schemas, studio config
/public           favicons, static assets
/styles           tailwind config / tokens
```

---

## 8. SEO architecture (this brand lives or dies on it)

- Per-page `<title>`, meta description, canonical, Open Graph + Twitter cards (from CMS `seo` field).
- **Structured data (JSON-LD):** `Person` (Siddharth), `TouristTrip`/`Event` (expeditions), `Book`, `Article` (blog), `ImageObject` (gallery), `Organization`.
- Auto-generated `sitemap.xml` + `robots.txt`.
- Target clusters: *Dudhwa tiger photography*, *Terai wildlife tours*, *Pilibhit safari*, *Siddharth Singh wildlife photographer*, *Nepal Terai wildlife*.
- Blog is the long-tail SEO engine — design it for steady publishing.
- Every image: descriptive `alt` + descriptive filename.

---

## 9. Performance budget

- LCP < 2.5s on 4G mobile; CLS ~0.
- Hero video: short, compressed, poster image, `preload="none"` on mobile.
- All gallery/photo images responsive + lazy-loaded; never ship full-res originals.
- Fonts: preconnect + `display: swap`; subset if possible.
- Lighthouse target: 90+ on Performance / SEO / Accessibility / Best Practices.

---

## 10. Integrations & ops

- **CMS:** Sanity Studio (hosted) for Siddharth to manage everything.
- **Email/leads:** Resend (transactional) → enquiry notifications.
- **Newsletter:** Mailchimp/Buttondown (optional) for the audience-building play.
- **Analytics:** Vercel Analytics + Google Search Console + GA4.
- **CI/CD:** Git push → Vercel preview deploy → promote to production.
- **Domains:** siddharthsingh.in (primary), sidinthewild.com (redirect/hold).

---

## 11. Build phases (suggested order)

1. **Foundation:** stack scaffold, Tailwind tokens (palette + type), layout (Header/Footer), Sanity schemas.
2. **Core pages:** Home + About + The Terai (with placeholder content blocks).
3. **CMS-driven lists:** Expeditions, Books, Gallery wired to Sanity.
4. **Blog + SEO layer:** JSON-LD, sitemap, meta.
5. **Forms + integrations:** enquiry, analytics, email.
6. **Polish:** animations, performance pass, accessibility audit, real content swap-in.

---

## 12. Open decisions (confirm with owner)

- Next.js + Sanity vs WordPress? (recommend the former)
- Is the enquiry just email, or also a stored CRM/lead list?
- E-commerce for books on-site, or external buy links only?
- Multi-language (Hindi) now or later?
- Hero: video or stills?
