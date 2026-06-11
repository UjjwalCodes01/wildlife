'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function FieldNotesSection() {
  return (
    <section className="min-h-[80vh] py-32 bg-ink border-t border-moss/30 relative overflow-hidden flex items-center">
      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left side: Book 3D Cover */}
        <div className="relative perspective-1000 flex justify-center">
          <motion.div 
            initial={{ rotateY: 30, opacity: 0, x: -50 }}
            whileInView={{ rotateY: -10, opacity: 1, x: 0 }}
            whileHover={{ rotateY: 0, scale: 1.05 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring" }}
            className="w-[300px] md:w-[400px] aspect-[2/3] bg-jungle rounded-r-lg shadow-2xl relative preserve-3d cursor-pointer border-l-8 border-moss/80"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center rounded-r-lg opacity-80 mix-blend-overlay"></div>
            
            {/* Book Spine Simulation */}
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-black/60 to-transparent"></div>
            
            {/* Cover Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 text-cream">
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-gold text-center">Field Notes</p>
              <div className="text-center">
                <h3 className="font-heading text-4xl md:text-5xl mb-2">The Tarai<br/>Journal</h3>
                <div className="w-12 h-[1px] bg-gold mx-auto mb-4"></div>
                <p className="font-sans text-sm tracking-widest text-cream/70 uppercase">Siddharth Singh</p>
              </div>
            </div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-r-lg"></div>
          </motion.div>
          
          {/* Subtle glow behind book */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-rust/10 blur-[80px] -z-10 rounded-full" />
        </div>

        {/* Right side: Copy */}
        <div className="flex flex-col items-start gap-8">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-heading text-cream"
          >
            Legacy Literature.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-cream/70 font-sans max-w-md leading-relaxed"
          >
            Siddharth’s written works serve as the definitive journals of the Terai. 
            Blending scientific observation with deeply personal storytelling, these field notes 
            are essential reading for anyone seeking to understand the soul of the forest.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/books" className="group flex items-center gap-3 text-gold font-sans uppercase tracking-[0.2em] text-sm hover:text-cream transition-colors">
              <span className="border-b border-gold group-hover:border-cream pb-1 transition-colors">Explore Books</span>
              <span>&rarr;</span>
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
