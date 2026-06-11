'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const EXPEDITIONS = [
  {
    id: 1,
    title: "Dudhwa Safari",
    season: "Winter 2026",
    image: "https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800&auto=format&fit=crop",
    desc: "Track the elusive tigers through dense fog and sal forests."
  },
  {
    id: 2,
    title: "Pilibhit Swamp Tigers",
    season: "Spring 2026",
    image: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=800&auto=format&fit=crop",
    desc: "Explore the wetlands where tigers have adapted to the water."
  },
  {
    id: 3,
    title: "Nepal Terai",
    season: "Autumn 2026",
    image: "https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800&auto=format&fit=crop",
    desc: "Cross the border into the pristine rhinos habitat of Nepal."
  }
];

export default function ExpeditionsSection() {
  return (
    <section className="min-h-screen py-32 border-t border-moss/30 bg-jungle relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-gold mb-4">Join the Trail</h2>
            <h3 className="text-5xl md:text-7xl font-heading text-cream">Expeditions</h3>
          </div>
          <Link href="/expeditions" className="group flex items-center gap-2 text-cream hover:text-gold transition-colors font-sans uppercase tracking-widest text-sm border-b border-moss hover:border-gold pb-1">
            View all dates 
            <span className="transform group-hover:translate-x-2 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EXPEDITIONS.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative aspect-[3/4] bg-ink rounded-lg overflow-hidden cursor-pointer"
            >
              {/* Image with zoom effect */}
              <div className="absolute inset-0">
                <img 
                  src={exp.image} 
                  alt={exp.title} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-90" />
              </div>
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <p className="text-gold text-xs font-sans tracking-[0.2em] uppercase mb-2">
                    {exp.season}
                  </p>
                  <h4 className="text-3xl font-heading text-cream mb-4">
                    {exp.title}
                  </h4>
                  <p className="text-cream/70 font-sans text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {exp.desc}
                  </p>
                </div>
              </div>
              
              {/* Animated Border */}
              <div className="absolute inset-4 border border-moss/0 group-hover:border-gold/30 transition-colors duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
