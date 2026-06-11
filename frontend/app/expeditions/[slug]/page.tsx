import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { client } from "@/lib/sanity";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sidinthewild.com";

const FALLBACK_EXPEDITIONS: Record<string, any> = {
  'dudhwa-winter-26': {
    title: 'Dudhwa Safari', season: 'Winter 2026', description: 'Track the elusive tigers through dense fog and sal forests. In small, intimate groups, we follow the tracks, listen to the calls, and wait with patience until the forest rewards us.', image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=2560&auto=format&fit=crop', spots: 2, totalSpots: 6, duration: '6 Days / 5 Nights', difficulty: 'Moderate', priceNote: 'Price on request', includes: ['All game drives in open jeep', 'Expert naturalist guide (Siddharth Singh)', 'Forest lodge accommodation', 'All meals', 'Park entry fees & camera fees', 'Pre-departure briefing materials'],
    itinerary: [
      { day: 1, title: 'Arrival & Briefing', body: 'Arrive at Dudhwa. Welcome dinner and full expedition briefing, including ethics, field craft basics, and wildlife photography fundamentals.' },
      { day: 2, title: 'Dawn Patrol — The Sal Forest', body: 'Pre-dawn drive into the heart of the sal forest. We track pugmarks left in the night. Afternoon at the grassland edges where the barasingha graze.' },
      { day: 3, title: 'The Swathala Area', body: 'Full day in the Swathala zone — historically the most productive area for tiger sightings. Siddharth shares his notes from the past two decades here.' },
      { day: 4, title: 'The Sonaripur Range', body: 'Morning drive into Sonaripur, known for its elephant herds and stunning birdlife. Afternoon photography masterclass around camp.' },
      { day: 5, title: 'Final Drives', body: 'Two drives on the last full day — maximising our chances. Evening around the fire, reviewing the week\'s images.' },
      { day: 6, title: 'Departure', body: 'Early morning walk around the lodge grounds, breakfast, and transfer to the nearest railway station.' },
    ],
  },
  'pilibhit-spring-26': {
    title: 'Pilibhit Swamp Tigers', season: 'Spring 2026', description: 'Explore the wetlands where tigers have adapted to the water. A truly unique photographic opportunity that few wildlife photographers ever witness.', image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=2560&auto=format&fit=crop', spots: 4, totalSpots: 6, duration: '5 Days / 4 Nights', difficulty: 'Moderate', priceNote: 'Price on request', includes: ['All game drives and boat excursions', 'Expert naturalist guide', 'Eco-lodge accommodation', 'All meals', 'Park entry & boat fees', 'Siddharth\'s field notes on swamp tigers'],
    itinerary: [
      { day: 1, title: 'Arrival', body: 'Arrive at Pilibhit. Evening orientation walk along the reserve buffer zone.' },
      { day: 2, title: 'Swamp Exploration', body: 'Boat excursion through the marsh channels at dawn. These are the tiger\'s highways — patience here is always rewarded.' },
      { day: 3, title: 'Deep Forest Drives', body: 'Full day jeep drives into the core tiger territory, tracking the resident individuals Siddharth has monitored for years.' },
      { day: 4, title: 'Bird & Reptile Focus', body: 'A morning dedicated to the extraordinary birdlife and the python population. Photography sessions at the waterhole.' },
      { day: 5, title: 'Final Morning & Departure', body: 'Dawn boat trip and drive before brunch and departure.' },
    ],
  },
  'nepal-autumn-26': {
    title: 'Nepal Terai', season: 'Autumn 2026', description: 'Cross the border into the pristine rhino habitat of Nepal. Witness the ecosystem without boundaries and document one of conservation\'s greatest success stories.', image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=2560&auto=format&fit=crop', spots: 0, totalSpots: 6, duration: '8 Days / 7 Nights', difficulty: 'Easy – Moderate', priceNote: 'Price on request (waitlist open)', includes: ['All game drives and elephant safaris', 'Expert naturalist guide', 'Premium jungle lodge', 'All meals', 'Nepal national park fees', 'Return flights Lucknow–Kathmandu'],
    itinerary: [
      { day: 1, title: 'Fly Kathmandu → Bharatpur', body: 'Arrival, transfer to Chitwan National Park. First briefing and sunset from the lodge.' },
      { day: 2, title: 'Rhino Country', body: 'Morning elephant-back safari into the grasslands. The one-horned rhino up close is an experience unlike any other.' },
      { day: 3, title: 'Tiger Territory', body: 'Full day jeep drives on the Chitwan core area roads. Tiger density here rivals Dudhwa.' },
      { day: 4, title: 'Bardiya Transfer', body: 'Drive west to Bardiya National Park — wilder and less-visited. Check in to jungle camp.' },
      { day: 5, title: 'Bardiya Wilderness', body: 'Two full drives in what many consider Nepal\'s best wildlife park. Smaller rhino population but arguably wilder conditions.' },
      { day: 6, title: 'Karnali River', body: 'A morning on the Karnali — home to Gangetic dolphins and crocodiles. Afternoon photography workshop.' },
      { day: 7, title: 'Final Drives', body: 'Last full day game drives in Bardiya. Debrief over dinner at camp.' },
      { day: 8, title: 'Departure', body: 'Morning walk and transfer to Nepalganj airport for return.' },
    ],
  },
  'kishanpur-winter-26': {
    title: 'Kishanpur Leopards', season: 'Winter 2026', description: 'Venture into the dense foliage to document the secretive leopards of Kishanpur Sanctuary. A destination for those who want a more intimate, less-visited Terai experience.', image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=2560&auto=format&fit=crop', spots: 5, totalSpots: 6, duration: '4 Days / 3 Nights', difficulty: 'Easy', priceNote: 'Price on request', includes: ['All game drives', 'Expert guide', 'Forest rest house accommodation', 'All meals', 'Sanctuary entry fees'],
    itinerary: [
      { day: 1, title: 'Arrival & Forest Walk', body: 'Arrive at Kishanpur. Afternoon walk in the buffer zone. Briefing on leopard behaviour.' },
      { day: 2, title: 'Leopard Tracking', body: 'Two drives through the leopard territory. Siddharth has been tracking a resident female and her cubs here since 2022.' },
      { day: 3, title: 'Bird & Small Mammal Day', body: 'Dedicated to Kishanpur\'s extraordinary birdlife (300+ species) and the shy hog deer population.' },
      { day: 4, title: 'Dawn Drive & Departure', body: 'Final dawn drive before brunch and transfer.' },
    ],
  },
};

export async function generateStaticParams() {
  const query = `*[_type == "expedition"]{ "slug": slug.current }`;
  let slugs = [];
  try {
    slugs = await client.fetch(query);
  } catch (error) {
    console.warn("Sanity fetch failed, using fallback static params");
  }
  
  if (!slugs || slugs.length === 0) {
    return Object.keys(FALLBACK_EXPEDITIONS).map((slug) => ({ slug }));
  }
  return slugs.map((s: { slug: string }) => ({ slug: s.slug }));
}

async function getExpeditionData(slug: string) {
  const query = `*[_type == "expedition" && slug.current == $slug][0] {
    title,
    season,
    description,
    "image": heroImage.asset->url,
    "spots": seatsLeft,
    "totalSpots": seatsTotal,
    duration,
    difficulty,
    priceNote,
    inclusions,
    itinerary
  }`;
  let data = null;
  try {
    data = await client.fetch(query, { slug });
  } catch (error) {
    console.warn(`Sanity fetch failed for expedition ${slug}, using fallback`);
  }
  
  if (!data) {
    return FALLBACK_EXPEDITIONS[slug] || null;
  }
  
  return {
    ...data,
    includes: data.inclusions || []
  };
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const exp = await getExpeditionData(slug);
  
  if (!exp) return {};
  return {
    title: `${exp.title} — ${exp.season} Wildlife Expedition`,
    description: exp.description,
    alternates: { canonical: `${BASE_URL}/expeditions/${slug}` },
    openGraph: {
      title: `${exp.title} — ${exp.season} | Sid in the Wild`,
      description: exp.description,
      url: `${BASE_URL}/expeditions/${slug}`,
      images: [{ url: exp.image, width: 1200, height: 800, alt: exp.title }],
    },
  };
}

export default async function ExpeditionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const expedition = await getExpeditionData(slug);
  if (!expedition) notFound();

  const isSoldOut = expedition.spots === 0;

  const tripJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${expedition.title} — ${expedition.season}`,
    description: expedition.description,
    url: `${BASE_URL}/expeditions/${slug}`,
    image: expedition.image,
    touristType: "Wildlife Photographer",
    availableLanguage: "English",
    provider: {
      "@type": "Person",
      name: "Siddharth Singh",
      url: BASE_URL,
    },
    offers: {
      "@type": "Offer",
      availability: isSoldOut
        ? "https://schema.org/SoldOut"
        : "https://schema.org/InStock",
      description: expedition.priceNote,
      url: `${BASE_URL}/contact`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tripJsonLd) }}
      />
      <main className="min-h-screen bg-ink">
      {/* Hero */}
      <section className="relative h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={expedition.image} alt={expedition.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-6 pb-16">
          <p className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-4">{expedition.season}</p>
          <h1 className="text-5xl md:text-8xl font-heading text-cream mb-6">{expedition.title}</h1>
          <div className="flex flex-wrap gap-6 text-cream/70 font-sans text-sm">
            <span className="flex items-center gap-2"><span className="text-gold">◦</span> {expedition.duration}</span>
            <span className="flex items-center gap-2"><span className="text-gold">◦</span> {expedition.difficulty}</span>
            <span className="flex items-center gap-2"><span className="text-gold">◦</span> Max {expedition.totalSpots} guests</span>
            {isSoldOut ? (
              <span className="text-rust font-semibold uppercase tracking-widest">Sold Out</span>
            ) : (
              <span className="text-gold font-semibold">{expedition.spots} spots remaining</span>
            )}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <section className="mb-20">
            <p className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-6">Overview</p>
            <p className="text-xl text-cream/80 font-sans leading-relaxed">{expedition.description}</p>
          </section>

          <section className="mb-20">
            <p className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-10">Day-by-Day Itinerary</p>
            <div className="flex flex-col gap-0 border-l border-moss/40 ml-4">
              {expedition.itinerary?.map((day: any, i: number) => (
                <div key={day.day || i} className="relative pl-8 pb-12 last:pb-0">
                  <div className="absolute left-0 -translate-x-1/2 w-3 h-3 rounded-full bg-ink border-2 border-gold mt-1" />
                  <p className="text-gold font-sans text-xs tracking-[0.2em] uppercase mb-2">Day {day.day}</p>
                  <h3 className="font-heading text-xl text-cream mb-3">{day.title}</h3>
                  <p className="text-cream/70 font-sans leading-relaxed text-sm">{day.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <p className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-8">What's Included</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {expedition.includes?.map((item: string) => (
                <li key={item} className="flex items-start gap-3 text-cream/80 font-sans text-sm">
                  <span className="text-gold mt-0.5 flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-28 bg-jungle/50 border border-moss/30 rounded-lg p-8 backdrop-blur">
            <p className="text-cream/50 font-sans text-xs tracking-[0.3em] uppercase mb-2">Investment</p>
            <p className="font-heading text-2xl text-gold mb-6">{expedition.priceNote}</p>

            {isSoldOut ? (
              <div>
                <p className="text-rust font-sans text-sm tracking-widest uppercase font-semibold mb-4">This expedition is full.</p>
                <p className="text-cream/60 font-sans text-sm mb-8">Join the waitlist and be first to know when a place becomes available.</p>
                <Link href="/contact" className="block w-full text-center px-8 py-4 bg-moss text-cream font-sans uppercase tracking-widest text-xs hover:bg-cream hover:text-ink transition-colors duration-300">
                  Join Waitlist
                </Link>
              </div>
            ) : (
              <div>
                <p className="text-cream/60 font-sans text-sm mb-8 leading-relaxed">
                  Price is on application. A detailed information pack will be sent upon receipt of your enquiry.
                </p>
                <Link href="/contact" className="block w-full text-center px-8 py-4 bg-gold text-ink font-sans uppercase tracking-widest text-xs font-semibold hover:bg-cream transition-colors duration-300">
                  Enquire to Book
                </Link>
              </div>
            )}

            <div className="mt-8 pt-8 border-t border-moss/30 flex flex-col gap-4">
              <div>
                <p className="text-cream/40 font-sans text-[10px] tracking-[0.2em] uppercase mb-1">Group Size</p>
                <p className="text-cream font-sans text-sm">Maximum {expedition.totalSpots} guests</p>
              </div>
              <div>
                <p className="text-cream/40 font-sans text-[10px] tracking-[0.2em] uppercase mb-1">Duration</p>
                <p className="text-cream font-sans text-sm">{expedition.duration}</p>
              </div>
              <div>
                <p className="text-cream/40 font-sans text-[10px] tracking-[0.2em] uppercase mb-1">Difficulty</p>
                <p className="text-cream font-sans text-sm">{expedition.difficulty}</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-moss/30">
              <Link href="/expeditions" className="text-cream/50 hover:text-gold font-sans text-xs tracking-widest uppercase transition-colors">&larr; All Expeditions</Link>
            </div>
          </div>
        </aside>
      </div>
    </main>
    </>
  );
}

