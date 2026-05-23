'use client';

import { motion } from 'framer-motion';

const PUBLICATIONS = [
  "National Geographic",
  "BBC Wildlife",
  "Sanctuary Asia",
  "The Guardian",
  "Outdoor Photography",
  "WWF Reports",
  "Asian Geographic",
  "Lonely Planet",
];

export default function PublicationsSection() {
  return (
    <section className="py-24 border-t border-moss/30 bg-ink relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[200px] bg-moss/20 blur-[100px] -z-10" />
      
      <div className="container mx-auto px-6 mb-12 text-center">
        <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-cream/50">
          Featured in 10,000+ Publications Worldwide
        </h2>
      </div>

      <div className="relative w-full flex overflow-x-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-ink to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-ink to-transparent z-10" />
        
        <motion.div 
          className="flex whitespace-nowrap gap-16 items-center px-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30,
          }}
        >
          {/* Double the array to create a seamless loop */}
          {[...PUBLICATIONS, ...PUBLICATIONS].map((pub, idx) => (
            <span 
              key={idx} 
              className="text-2xl md:text-4xl font-heading text-moss hover:text-gold transition-colors duration-500 cursor-default"
            >
              {pub}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
