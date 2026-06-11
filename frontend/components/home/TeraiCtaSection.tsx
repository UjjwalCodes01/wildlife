'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function TeraiCtaSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden border-t border-moss/30">
      {/* Full-bleed background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2560&auto=format&fit=crop"
          alt="Terai Landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gold font-sans uppercase tracking-[0.4em] text-sm mb-6"
        >
          One Ecosystem
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-5xl md:text-8xl font-heading text-cream leading-tight mb-8"
        >
          The Terai:<br />
          <span className="text-gold italic">Nature's last stronghold.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-cream/80 font-sans text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          The Terai Arc is one of the most biodiverse regions on earth. Spanning the foothills of the Himalayas 
          across India and Nepal, it is a living corridor for tigers, rhinos, leopards, and thousands of species.
          And Siddharth knows it like few others alive.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
        >
          <Link
            href="/the-terai"
            className="inline-block px-10 py-5 bg-gold text-ink font-sans uppercase tracking-widest text-sm font-semibold hover:bg-cream transition-colors duration-300"
          >
            Explore the Terai
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
