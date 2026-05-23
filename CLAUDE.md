# CLAUDE.md

Project instructions for any AI agent working on this codebase. Read this fully before writing code.

---

## 1. What we're building

A personal-brand website for **Siddharth Singh** — a wildlife photographer, author, and Terai-region specialist based in Lucknow, India. The site sells guided wildlife photography expeditions and, just as importantly, establishes Siddharth as *the* authority on the wildlife of the Terai (Dudhwa, Pilibhit, Kishanpur) and the Nepal Terai.

- **Primary brand name:** Siddharth Singh
- **Tagline / handle:** "Sid in the Wild"
- **Primary domain:** siddharthsingh.in (also holding sidinthewild.com)
- **Audience:** serious amateur & pro wildlife photographers, affluent nature travellers (India + international), conservation-minded readers.

## 2. Positioning — read this before any design decision

Two competitors were given as references: Nature Wanderers (naturewanderers.com) and Wildlense (wildlense.com). **Do NOT clone them.** They are broad, corporate, multi-continent tour operators. Siddharth's advantage is the opposite: deep, almost literary mastery of *one* landscape.

The brand promise is: **"The man who knows the Terai better than anyone."**

Every decision should reinforce three pillars:
1. **Regional authority** — Terai & Nepal specialist, not a generic safari company.
2. **Authorship / legacy literature** — he has written books; the writing is central, not a footnote.
3. **Proof** — 10,000+ international publications, 20+ years in the field.

When in doubt, choose "expert naturalist-storyteller" over "glossy travel agency."

## 3. Aesthetic direction

- **Tone:** editorial and cinematic — National Geographic feature meets an old naturalist's field journal. Refined, not flashy.
- **The photos ARE the design.** Keep the UI quiet so the wildlife imagery dominates. Full-bleed images, generous negative space.
- **Theme:** dark/atmospheric. Dark backgrounds make wildlife photos pop and feel premium.
- **Palette (CSS variables, use these names):**
  - `--ink: #100f0a` (near-black base)
  - `--jungle: #1c2417` / `--moss: #2e3a24` (deep greens)
  - `--cream: #f3ecdb` (body text on dark)
  - `--gold: #cd9a35` (primary accent — tall grass)
  - `--rust: #b35326` / `--tiger: #dc7a2c` (sharp accent, use sparingly)
- **Typography:** characterful serif for display (e.g. Fraunces or Cormorant) + clean sans for body (e.g. Hanken Grotesk). The serif signals "author"; the sans keeps it modern. Never use Inter/Roboto/Arial as the headline face.
- **Motion:** subtle and intentional — staggered reveals on scroll, one well-orchestrated hero. No gratuitous effects.
- **Avoid:** white corporate backgrounds, purple gradients, stock-photo aesthetic, clutter.

## 4. Site structure (sitemap)

- **Home** — hero (ideally a short looping video or a hero image), positioning statement, featured expeditions, Terai intro, books, gallery teaser, press/publications, testimonial, enquiry CTA.
- **About** — the personal story; lean hard into the 20-year journey, the books, the publications. This page builds the brand.
- **The Terai** — frames Dudhwa / Pilibhit / Kishanpur / Nepal Terai as ONE ecosystem he knows intimately. Not a checklist of parks.
- **Expeditions** — small-group, limited-seat tours with dates, itinerary, and "enquire" (price on request). Mirror the trip-card pattern of the references but feel more premium.
- **Field Notes / Books** — his published books + a bookshop. The legacy-literature pillar.
- **Gallery / Portfolio** — serious, high-quality photo grid. Captions with species + location.
- **Blog** — important for SEO and for proving authority over time.
- **Contact / Enquiry** — form + email + phone + Instagram.

## 5. Technical conventions

> Fill in / confirm the stack with the project owner before scaffolding. Defaults below assume a static, fast, content-driven marketing site.

- **Stack (proposed):** Next.js + TypeScript, or plain HTML/CSS/JS if kept simple. Confirm before building.
- **Styling:** CSS variables for all colors/fonts (see palette above). Mobile-first.
- **Mobile-first is mandatory** — most Indian traffic is on phones. Test narrow viewports first.
- **Performance:** images are the heaviest asset. Use responsive `srcset`, lazy-loading, modern formats (WebP/AVIF), and compress aggressively. Hero video must be short and optimized.
- **SEO:** semantic HTML, per-page meta titles/descriptions, Open Graph tags, alt text on every wildlife image (species + location), sitemap.xml. The site lives or dies on ranking for terms like "Dudhwa tiger photography," "Terai wildlife tours," "Siddharth Singh wildlife photographer."
- **Accessibility:** sufficient contrast (cream-on-dark passes; check gold-on-dark), keyboard nav, focus states, reduced-motion support.
- **Forms:** enquiry form should validate and have a clear success state. Wire to email/CRM (confirm provider).

## 6. Content rules

- **All copy, dates, prices, book titles, and testimonials currently in any draft are PLACEHOLDERS.** Do not treat them as real. Replace only with content the owner provides.
- **Never invent** publication names, awards, or quotes. Use real ones supplied by Siddharth, or leave a clearly-marked placeholder.
- **Imagery:** use only Siddharth's own photographs (or licensed/owned assets). Do not pull copyrighted images from the web. Where real photos aren't available yet, use clearly-labelled placeholder blocks.
- Credibility signals (publication count, book covers, press logos, testimonials) should be prominent and verified.

## 7. Definition of done (for any task)

- Matches the positioning and aesthetic above.
- Fully responsive, tested on mobile + desktop.
- No placeholder content left in a "shipped" page without the owner's sign-off.
- Images optimized; Lighthouse performance + SEO + accessibility in good shape.
- All links and the enquiry form work.

## 8. Open questions to confirm with the owner

- Final stack & hosting?
- Real expedition list, dates, and pricing model?
- Exact book titles + where they're sold?
- Real publication/press list and any awards?
- Photo library handover (and rights)?
- Is there a video asset for the hero?
