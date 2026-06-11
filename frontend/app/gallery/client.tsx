'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

type Category = 'All' | 'Tigers' | 'Leopards' | 'Landscape' | 'Birds';

const FALLBACK_PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1200&auto=format&fit=crop', caption: 'Bengal Tiger, Dudhwa NP', species: 'Bengal Tiger', location: 'Dudhwa NP, India', category: 'Tigers' as const },
  { src: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=1200&auto=format&fit=crop', caption: 'Leopard at Dawn, Kishanpur', species: 'Indian Leopard', location: 'Kishanpur WLS, India', category: 'Leopards' as const },
  { src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop', caption: 'Dawn Mist, Terai Grasslands', species: 'Landscape', location: 'Terai Arc, India', category: 'Landscape' as const },
  { src: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1200&auto=format&fit=crop', caption: 'Swamp Tiger, Pilibhit', species: 'Bengal Tiger', location: 'Pilibhit TR, India', category: 'Tigers' as const },
  { src: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=1200&auto=format&fit=crop', caption: 'Forest Leopard, Nepal Terai', species: 'Indian Leopard', location: 'Bardiya NP, Nepal', category: 'Leopards' as const },
  { src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop', caption: 'Sal Forest at Dusk', species: 'Landscape', location: 'Dudhwa NP, India', category: 'Landscape' as const },
  { src: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1200&auto=format&fit=crop', caption: 'Tiger in the Grass', species: 'Bengal Tiger', location: 'Kishanpur WLS, India', category: 'Tigers' as const },
  { src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop', caption: 'Grassland at Sunrise', species: 'Landscape', location: 'Terai Arc, Nepal', category: 'Landscape' as const },
  { src: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=1200&auto=format&fit=crop', caption: 'Crested Serpent Eagle', species: 'Crested Serpent Eagle', location: 'Pilibhit TR, India', category: 'Birds' as const },
];

const CATEGORIES: Category[] = ['All', 'Tigers', 'Leopards', 'Landscape', 'Birds'];

function mapSpeciesToCategory(species: string | undefined): Category {
  if (!species) return 'All';
  const s = species.toLowerCase();
  if (s.includes('tiger')) return 'Tigers';
  if (s.includes('leopard')) return 'Leopards';
  if (s.includes('bird') || s.includes('eagle') || s.includes('owl')) return 'Birds';
  if (s.includes('landscape') || s.includes('forest')) return 'Landscape';
  return 'All';
}

export default function GalleryClient({ initialPhotos }: { initialPhotos?: any[] }) {
  const photosToDisplay = initialPhotos && initialPhotos.length > 0 ? initialPhotos.map(p => ({
    ...p,
    category: mapSpeciesToCategory(p.species)
  })) : FALLBACK_PHOTOS;

  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === 'All' ? photosToDisplay : photosToDisplay.filter((p: any) => p.category === activeCategory);
  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevPhoto = () => setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));
  const nextPhoto = () => setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));
  const col1 = filtered.filter((_, i) => i % 3 === 0);
  const col2 = filtered.filter((_, i) => i % 3 === 1);
  const col3 = filtered.filter((_, i) => i % 3 === 2);

  return (
    <main className="bg-ink min-h-screen pt-32 pb-32">
      <section className="container mx-auto px-6 mb-16 text-center">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-6">Portfolio</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-5xl md:text-7xl font-heading text-cream mb-6">Moments in the Wild</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-cream/60 font-sans max-w-xl mx-auto">Twenty years of field work across the Terai Arc. Click any photo to explore.</motion.p>
      </section>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="container mx-auto px-6 mb-16 flex flex-wrap justify-center gap-3">
        {CATEGORIES.map((cat) => (
          <button key={cat} id={`filter-${cat.toLowerCase()}`} onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 font-sans text-xs tracking-[0.2em] uppercase transition-all duration-300 border ${activeCategory === cat ? 'bg-gold text-ink border-gold' : 'bg-transparent text-cream/70 border-moss/40 hover:border-gold/60 hover:text-cream'}`}>
            {cat}
          </button>
        ))}
      </motion.div>

      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="flex flex-col gap-4 md:gap-6">
            {col1.map((photo) => <PhotoCard key={photo.caption} photo={photo} onClick={() => openLightbox(filtered.indexOf(photo))} />)}
          </div>
          <div className="flex flex-col gap-4 md:gap-6 md:mt-12">
            {col2.map((photo) => <PhotoCard key={photo.caption} photo={photo} onClick={() => openLightbox(filtered.indexOf(photo))} />)}
          </div>
          <div className="flex flex-col gap-4 md:gap-6 md:-mt-8">
            {col3.map((photo) => <PhotoCard key={photo.caption} photo={photo} onClick={() => openLightbox(filtered.indexOf(photo))} />)}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center" onClick={closeLightbox}>
            <button id="lightbox-close" aria-label="Close" onClick={closeLightbox} className="absolute top-6 right-6 text-cream/70 hover:text-cream z-10 p-2"><X size={28} /></button>
            <button id="lightbox-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); prevPhoto(); }} className="absolute left-4 md:left-8 text-cream/70 hover:text-cream z-10 p-2"><ChevronLeft size={36} /></button>
            <button id="lightbox-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); nextPhoto(); }} className="absolute right-4 md:right-8 text-cream/70 hover:text-cream z-10 p-2"><ChevronRight size={36} /></button>
            <motion.div key={lightboxIndex} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="relative max-w-5xl max-h-[85vh] w-full mx-16" onClick={(e) => e.stopPropagation()}>
              <img src={filtered[lightboxIndex].src} alt={filtered[lightboxIndex].caption} className="w-full max-h-[72vh] object-contain" />
              <div className="mt-4 flex justify-between items-end">
                <div>
                  <p className="font-heading text-cream text-xl">{filtered[lightboxIndex].caption}</p>
                  <p className="font-sans text-cream/50 text-sm tracking-wider mt-1">{filtered[lightboxIndex].species} — {filtered[lightboxIndex].location}</p>
                </div>
                <p className="font-sans text-cream/30 text-sm">{lightboxIndex + 1} / {filtered.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="container mx-auto px-6 mt-32 text-center border-t border-moss/30 pt-20">
        <p className="text-cream/50 font-sans text-xs tracking-[0.3em] uppercase mb-4">Available as Fine Art Prints</p>
        <h2 className="text-3xl md:text-5xl font-heading text-cream mb-8">Own a Piece of the Wild</h2>
        <Link href="/contact" className="inline-block px-10 py-4 border border-gold text-gold font-sans uppercase tracking-widest text-sm hover:bg-gold hover:text-ink transition-colors duration-300">Enquire about Prints</Link>
      </section>
    </main>
  );
}

function PhotoCard({ photo, onClick }: { photo: typeof FALLBACK_PHOTOS[0]; onClick: () => void }) {
  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
      className="group relative overflow-hidden cursor-pointer rounded-sm border border-moss/20" onClick={onClick}>
      <img src={photo.src} alt={photo.caption} className="w-full h-auto object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-cream font-heading text-base">{photo.caption}</p>
        <p className="text-cream/60 font-sans text-xs tracking-wider mt-0.5">{photo.location}</p>
      </div>
    </motion.div>
  );
}
