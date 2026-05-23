'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const REGIONS = [
  {
    id: 'dudhwa',
    name: 'Dudhwa National Park',
    coordinates: { x: 45, y: 30 }, // percentage
    description: 'A stronghold of the tiger and the highly endangered barasingha. The quintessential Terai experience.',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'pilibhit',
    name: 'Pilibhit Tiger Reserve',
    coordinates: { x: 30, y: 50 },
    description: 'Swamp tigers have adapted to these wetlands, making it a unique landscape for wildlife observation.',
    image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'kishanpur',
    name: 'Kishanpur Wildlife Sanctuary',
    coordinates: { x: 55, y: 40 },
    description: 'Dense sal forests that hide the shy leopards and a myriad of bird species.',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'nepal-terai',
    name: 'The Nepal Terai',
    coordinates: { x: 65, y: 20 },
    description: 'Crossing borders into the rhinos territory, showing the ecosystem knows no boundaries.',
    image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=600&auto=format&fit=crop'
  }
];

export default function TheTeraiPage() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-ink relative overflow-hidden flex items-center justify-center">
      
      {/* Immersive Background Image (Placeholder map/landscape) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2560&auto=format&fit=crop" 
          alt="The Terai Landscape" 
          className="w-full h-full object-cover opacity-30" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
      </div>

      <div className="absolute top-32 left-6 md:left-16 z-10 max-w-md pointer-events-none">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-4"
        >
          One Ecosystem
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-heading text-cream leading-tight"
        >
          The Terai
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-cream/70 font-sans mt-4"
        >
          Hover over the hotspots to explore the vital organs of this vast, untamed landscape.
        </motion.p>
      </div>

      {/* Interactive Map Area */}
      <div className="relative w-full h-[80vh] max-w-7xl mx-auto z-20 mt-20">
        {REGIONS.map((region) => (
          <div 
            key={region.id}
            className="absolute"
            style={{ left: `${region.coordinates.x}%`, top: `${region.coordinates.y}%` }}
            onMouseEnter={() => setActiveRegion(region.id)}
            onMouseLeave={() => setActiveRegion(null)}
          >
            {/* Hotspot Pulse */}
            <div className="relative w-6 h-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer group">
              <div className="absolute inset-0 bg-gold rounded-full animate-ping opacity-70" />
              <div className="absolute inset-1 bg-gold rounded-full shadow-[0_0_15px_rgba(205,154,53,1)]" />
              <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-cream font-sans text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                {region.name}
              </div>
            </div>

            {/* Popup Card */}
            <AnimatePresence>
              {activeRegion === region.id && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-8 left-1/2 -translate-x-1/2 w-72 bg-jungle/80 backdrop-blur-xl border border-moss rounded-lg overflow-hidden shadow-2xl z-50 pointer-events-auto"
                >
                  <img src={region.image} alt={region.name} className="w-full h-32 object-cover" />
                  <div className="p-5">
                    <h3 className="font-heading text-xl text-cream mb-2">{region.name}</h3>
                    <p className="font-sans text-xs text-cream/70 mb-4">{region.description}</p>
                    <Link 
                      href={`/the-terai/${region.id}`}
                      className="inline-block text-gold font-sans uppercase tracking-widest text-[10px] hover:text-cream transition-colors"
                    >
                      Explore Area &rarr;
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </main>
  );
}
