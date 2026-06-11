'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';

const REGIONS = [
  { id: 'dudhwa', name: 'Dudhwa National Park', coordinates: { x: 45, y: 30 }, tagline: 'The Quintessential Terai', description: 'A stronghold of the tiger and the highly endangered barasingha. Dense sal forests, swaying grasslands, and a tiger density among the highest in India.', highlights: ['Bengal Tiger', 'Barasingha', 'Gharial', 'Hornbill'], bestSeason: 'November – March', image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1200&auto=format&fit=crop' },
  { id: 'pilibhit', name: 'Pilibhit Tiger Reserve', coordinates: { x: 28, y: 52 }, tagline: 'Where Tigers Wade', description: "Pilibhit's swamp tigers have adapted to an almost amphibious existence. Where the boundary between land and water dissolves.", highlights: ['Swamp Tiger', 'Fishing Cat', 'Marsh Deer', 'Python'], bestSeason: 'October – April', image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=1200&auto=format&fit=crop' },
  { id: 'kishanpur', name: 'Kishanpur Wildlife Sanctuary', coordinates: { x: 58, y: 42 }, tagline: "The Leopard's Domain", description: 'Dense sal forests hide the shy leopards of Kishanpur. This sanctuary rewards the patient observer with over 300 bird species and thriving mammals.', highlights: ['Indian Leopard', 'Hog Deer', 'Monitor Lizard', 'Painted Stork'], bestSeason: 'October – March', image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1200&auto=format&fit=crop' },
  { id: 'nepal-terai', name: 'The Nepal Terai', coordinates: { x: 68, y: 18 }, tagline: 'Borderless Wilderness', description: "The Terai recognises no political boundary. Here, the greater one-horned rhinoceros thrives — one of conservation's greatest success stories.", highlights: ['One-Horned Rhino', 'Bengal Tiger', 'Gangetic Dolphin', 'Giant Hornbill'], bestSeason: 'October – May', image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=1200&auto=format&fit=crop' },
];

export default function TeraiClient() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-ink">
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2560&auto=format&fit=crop" alt="Terai landscape" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        </div>
        <div className="absolute top-28 left-6 md:left-16 z-10 max-w-md pointer-events-none">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-4">One Ecosystem</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-5xl md:text-7xl font-heading text-cream leading-tight">The Terai</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-cream/70 font-sans mt-4 leading-relaxed">Hover the hotspots to explore this vast landscape. The Terai Arc knows no borders.</motion.p>
        </div>
        <div className="relative w-full h-[80vh] max-w-7xl mx-auto z-20">
          {REGIONS.map((region) => (
            <div key={region.id} className="absolute" style={{ left: `${region.coordinates.x}%`, top: `${region.coordinates.y}%` }}
              onMouseEnter={() => setActiveRegion(region.id)} onMouseLeave={() => setActiveRegion(null)}>
              <div className="relative w-6 h-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer group">
                <div className="absolute inset-0 bg-gold rounded-full animate-ping opacity-60" />
                <div className="absolute inset-1 bg-gold rounded-full shadow-[0_0_15px_rgba(205,154,53,1)]" />
                <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-cream font-sans text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity bg-ink/80 px-2 py-1 rounded">{region.name}</div>
              </div>
              <AnimatePresence>
                {activeRegion === region.id && (
                  <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.3 }}
                    className="absolute top-10 left-1/2 -translate-x-1/2 w-64 bg-jungle/90 backdrop-blur-xl border border-moss rounded-lg overflow-hidden shadow-2xl z-50">
                    <img src={region.image} alt={region.name} className="w-full h-28 object-cover" />
                    <div className="p-4">
                      <p className="text-gold font-sans text-[10px] tracking-[0.2em] uppercase mb-1">{region.tagline}</p>
                      <h3 className="font-heading text-lg text-cream mb-2">{region.name}</h3>
                      <a href={`#${region.id}`} className="text-gold font-sans uppercase tracking-widest text-[10px] hover:text-cream transition-colors">Learn More &rarr;</a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {REGIONS.map((region, index) => {
        const isEven = index % 2 === 0;
        return (
          <section key={region.id} id={region.id} className={`py-32 border-t border-moss/30 ${isEven ? 'bg-ink' : 'bg-jungle'}`}>
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: isEven ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8 }} className={!isEven ? 'md:order-2' : ''}>
                <div className="aspect-[4/3] overflow-hidden rounded-lg border-4 border-moss/20 group">
                  <img src={region.image} alt={`${region.name} — ${region.tagline}`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: isEven ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8, delay: 0.2 }} className={`flex flex-col gap-6 ${!isEven ? 'md:order-1' : ''}`}>
                <p className="text-gold font-sans uppercase tracking-[0.3em] text-sm">{region.tagline}</p>
                <h2 className="text-4xl md:text-6xl font-heading text-cream">{region.name}</h2>
                <p className="text-cream/70 font-sans leading-relaxed text-lg">{region.description}</p>
                <div>
                  <p className="text-cream/40 font-sans text-xs tracking-[0.2em] uppercase mb-3">Key Species</p>
                  <div className="flex flex-wrap gap-2">
                    {region.highlights.map((h) => (<span key={h} className="px-3 py-1.5 border border-moss/50 text-cream/80 font-sans text-xs tracking-widest uppercase">{h}</span>))}
                  </div>
                </div>
                <div>
                  <p className="text-cream/40 font-sans text-xs tracking-[0.2em] uppercase mb-1">Best Season</p>
                  <p className="text-cream font-sans text-sm">{region.bestSeason}</p>
                </div>
                <Link href="/expeditions" className="self-start group flex items-center gap-3 text-gold font-sans uppercase tracking-[0.2em] text-sm hover:text-cream transition-colors mt-2">
                  <span className="border-b border-gold group-hover:border-cream pb-1">View Expeditions</span>
                  <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </Link>
              </motion.div>
            </div>
          </section>
        );
      })}

      <section className="py-32 border-t border-moss/30 bg-ink text-center">
        <div className="container mx-auto px-6">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-6xl font-heading text-cream mb-6">Ready to enter the wild?</motion.h2>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-4 justify-center">
            <Link href="/expeditions" className="px-10 py-4 bg-gold text-ink font-sans uppercase tracking-widest text-sm font-semibold hover:bg-cream transition-colors duration-300">Browse Expeditions</Link>
            <Link href="/contact" className="px-10 py-4 border border-cream/30 text-cream font-sans uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition-colors duration-300">Custom Enquiry</Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
