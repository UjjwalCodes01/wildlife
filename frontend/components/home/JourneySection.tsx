'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';

export default function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [5, -5]);

  return (
    <section ref={containerRef} className="min-h-screen flex items-center justify-center border-t border-moss/30 relative overflow-hidden py-32 bg-ink">
      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left text column */}
        <div className="order-2 md:order-1 flex flex-col items-start gap-8">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading text-cream leading-[1.1]"
          >
            Two decades<br />
            <span className="text-gold italic">in the tall grass.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-cream/80 max-w-lg font-sans leading-relaxed"
          >
            The Terai is not just a destination; it's a living, breathing ecosystem. 
            From the elusive tigers of Dudhwa to the swamps of Pilibhit, 
            my lens captures the untamed spirit of the wild.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/about" className="px-8 py-4 bg-gold text-ink font-serif tracking-widest uppercase text-sm font-semibold rounded hover:bg-cream transition-colors duration-300">
              Read the story
            </Link>
          </motion.div>
        </div>

        {/* Right images column */}
        <div className="order-1 md:order-2 relative h-[600px] w-full">
          <motion.div 
            style={{ y: y1, rotate: rotate1 }}
            className="absolute top-10 right-10 w-[60%] aspect-[4/5] bg-moss rounded-sm overflow-hidden border-8 border-ink shadow-2xl z-10"
          >
            <img src="https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800&auto=format&fit=crop" alt="Tiger in tall grass" className="w-full h-full object-cover" />
          </motion.div>
          
          <motion.div 
            style={{ y: y2, rotate: rotate2 }}
            className="absolute bottom-10 left-0 w-[55%] aspect-square bg-jungle rounded-sm overflow-hidden border-8 border-ink shadow-2xl z-20"
          >
            <img src="https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=800&auto=format&fit=crop" alt="Leopard" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
          </motion.div>
          
          {/* Accent decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-rust/10 blur-3xl rounded-full -z-10" />
        </div>
      </div>
    </section>
  );
}
