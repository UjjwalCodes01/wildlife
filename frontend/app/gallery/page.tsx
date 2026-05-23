'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const IMAGES_COL_1 = [
  "https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop",
];

const IMAGES_COL_2 = [
  "https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop",
];

const IMAGES_COL_3 = [
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=600&auto=format&fit=crop",
];

export default function GalleryPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <main className="bg-ink min-h-screen pt-32 pb-64">
      <section className="container mx-auto px-6 mb-24 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-6"
        >
          Portfolio
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-heading text-cream mb-6"
        >
          Moments in the Wild
        </motion.h1>
      </section>

      <section ref={containerRef} className="container mx-auto px-6 h-[200vh] relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start sticky top-32">
          
          {/* Column 1 */}
          <motion.div style={{ y: y1 }} className="flex flex-col gap-8">
            {IMAGES_COL_1.map((src, i) => (
              <ImageCard key={i} src={src} index={i} />
            ))}
          </motion.div>

          {/* Column 2 (Center - moves fastest) */}
          <motion.div style={{ y: y2 }} className="flex flex-col gap-8 md:mt-32">
            {IMAGES_COL_2.map((src, i) => (
              <ImageCard key={i} src={src} index={i} />
            ))}
          </motion.div>

          {/* Column 3 */}
          <motion.div style={{ y: y3 }} className="flex flex-col gap-8 md:-mt-16">
            {IMAGES_COL_3.map((src, i) => (
              <ImageCard key={i} src={src} index={i} />
            ))}
          </motion.div>

        </div>
      </section>
    </main>
  );
}

function ImageCard({ src, index }: { src: string, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="w-full relative group cursor-pointer overflow-hidden rounded-sm border border-moss/20"
    >
      <img 
        src={src} 
        alt="Wildlife photograph" 
        className="w-full h-auto object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" 
      />
      <div className="absolute inset-0 bg-ink/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}
