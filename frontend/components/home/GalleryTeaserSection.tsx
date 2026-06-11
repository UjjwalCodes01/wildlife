'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const GALLERY_PREVIEWS = [
  {
    src: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop',
    caption: 'Bengal Tiger, Dudhwa',
    orientation: 'portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop',
    caption: 'Dawn Mist, Terai Grasslands',
    orientation: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=600&auto=format&fit=crop',
    caption: 'Leopard, Kishanpur',
    orientation: 'portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop',
    caption: 'Swamp Tiger, Pilibhit',
    orientation: 'portrait',
  },
];

export default function GalleryTeaserSection() {
  return (
    <section className="py-32 border-t border-moss/30 bg-ink relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-4"
            >
              Portfolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-heading text-cream"
            >
              Moments in<br />the Wild
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/gallery"
              className="group flex items-center gap-2 text-cream hover:text-gold transition-colors font-sans uppercase tracking-widest text-sm border-b border-moss hover:border-gold pb-1"
            >
              View full portfolio
              <span className="transform group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          </motion.div>
        </div>

        {/* Asymmetric photo grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {GALLERY_PREVIEWS.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className={`group relative overflow-hidden cursor-pointer rounded-sm border border-moss/20 ${
                i === 1 ? 'md:row-span-2 md:col-span-2' : ''
              }`}
              style={{ aspectRatio: i === 1 ? '16/10' : '3/4' }}
            >
              <Link href="/gallery" className="block w-full h-full">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-cream font-sans text-xs tracking-widest uppercase">{photo.caption}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
