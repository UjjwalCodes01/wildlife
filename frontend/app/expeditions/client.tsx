'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';

const FALLBACK_EXPEDITIONS = [
  {
    id: 'dudhwa-winter-26',
    title: 'Dudhwa Safari',
    season: 'Winter 2026',
    description: 'Track the elusive tigers through dense fog and sal forests in small, intimate groups.',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1200&auto=format&fit=crop',
    spots: 2,
    totalSpots: 6,
  },
  {
    id: 'pilibhit-spring-26',
    title: 'Pilibhit Swamp Tigers',
    season: 'Spring 2026',
    description: 'Explore the wetlands where tigers have adapted to the water. A truly unique photographic opportunity.',
    image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=1200&auto=format&fit=crop',
    spots: 4,
    totalSpots: 6,
  },
  {
    id: 'nepal-autumn-26',
    title: 'Nepal Terai',
    season: 'Autumn 2026',
    description: 'Cross the border into the pristine rhinos habitat of Nepal. Witness the ecosystem without boundaries.',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1200&auto=format&fit=crop',
    spots: 0,
    totalSpots: 6,
  },
  {
    id: 'kishanpur-winter-26',
    title: 'Kishanpur Leopards',
    season: 'Winter 2026',
    description: 'Venture into the dense foliage to document the secretive leopards of Kishanpur Sanctuary.',
    image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=1200&auto=format&fit=crop',
    spots: 5,
    totalSpots: 6,
  }
];

export default function ExpeditionsPage({ initialExpeditions }: { initialExpeditions?: any[] }) {
  const expeditionsToDisplay = initialExpeditions && initialExpeditions.length > 0 ? initialExpeditions : FALLBACK_EXPEDITIONS;
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <main className="bg-ink">
      {/* Scroll Jacking Container */}
      <section ref={targetRef} className="relative h-[400vh]">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          
          <motion.div style={{ x }} className="flex gap-16 px-16">
            
            {/* Title Slide */}
            <div className="w-[80vw] md:w-[40vw] h-[70vh] flex flex-col justify-center shrink-0 pl-8 md:pl-24">
              <h1 className="text-6xl md:text-8xl font-heading text-cream mb-6">
                Into the<br/>Wild
              </h1>
              <p className="text-xl text-cream/70 font-sans max-w-md">
                Scroll to view upcoming expeditions. Limited to small groups to ensure the highest quality photographic opportunities.
              </p>
            </div>

            {/* Expedition Cards */}
            {expeditionsToDisplay.map((exp) => (
              <div key={exp.id} className="w-[85vw] md:w-[60vw] h-[70vh] shrink-0 relative group rounded-xl overflow-hidden cursor-pointer">
                
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={exp.image} 
                    alt={exp.title} 
                    className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 p-8 md:p-16 flex flex-col justify-between">
                  
                  {/* Top Bar */}
                  <div className="flex justify-between items-start">
                    <span className="px-4 py-2 bg-moss/80 backdrop-blur text-cream font-sans text-xs tracking-widest uppercase rounded">
                      {exp.season}
                    </span>
                    
                    {exp.spots === 0 ? (
                      <span className="text-rust font-sans text-xs tracking-widest uppercase font-bold bg-ink/50 px-4 py-2 rounded">
                        Sold Out
                      </span>
                    ) : (
                      <span className="text-gold font-sans text-xs tracking-widest uppercase font-bold bg-ink/50 px-4 py-2 rounded">
                        {exp.spots} Spots Left
                      </span>
                    )}
                  </div>

                  {/* Bottom Content */}
                  <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <h2 className="text-4xl md:text-6xl font-heading text-cream mb-4">
                      {exp.title}
                    </h2>
                    <p className="text-lg text-cream/80 font-sans max-w-xl mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {exp.description}
                    </p>
                    
                    <Link 
                      href={`/expeditions/${exp.id}`}
                      className="inline-block px-8 py-4 bg-gold text-ink font-sans uppercase tracking-widest text-xs font-semibold rounded hover:bg-cream transition-colors opacity-0 group-hover:opacity-100 duration-500 delay-200"
                    >
                      View Itinerary
                    </Link>
                  </div>
                </div>
                
                {/* Frame Border */}
                <div className="absolute inset-4 border border-moss/0 group-hover:border-gold/30 rounded-lg transition-colors duration-700 pointer-events-none" />
              </div>
            ))}

            {/* End Slide */}
            <div className="w-[80vw] md:w-[40vw] h-[70vh] flex flex-col justify-center items-center shrink-0 border-l border-moss/30 ml-16">
              <h2 className="text-4xl font-heading text-cream mb-6 text-center">
                Can't find what you're looking for?
              </h2>
              <Link 
                href="/contact"
                className="text-gold font-sans uppercase tracking-widest text-sm border-b border-gold pb-1 hover:text-cream hover:border-cream transition-colors"
              >
                Enquire about custom trips
              </Link>
            </div>

          </motion.div>
        </div>
      </section>
    </main>
  );
}
