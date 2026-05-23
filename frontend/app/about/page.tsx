'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const MILESTONES = [
  {
    year: '2004',
    title: 'First Step into the Terai',
    description: 'Armed with a basic film camera and an unyielding curiosity, Siddharth made his first expedition into Dudhwa National Park. This marked the beginning of a lifelong obsession with the tall grass.',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2010',
    title: 'Discovering the Swamp Tigers',
    description: 'Months of tracking through the wetlands of Pilibhit led to the groundbreaking documentation of tigers that had adapted to an almost amphibious lifestyle.',
    image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2015',
    title: 'Publication: The Tarai Journal',
    description: 'The release of his first major field notes. The book became an essential reference for naturalists and wildlife enthusiasts across the globe.',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2020',
    title: 'Crossing into Nepal',
    description: 'Expanding the narrative to view the Terai as a single, borderless ecosystem. Documenting the greater one-horned rhinoceros in its pristine habitat.',
    image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2026',
    title: 'Leading Expeditions',
    description: 'Today, Siddharth guides a select few into the heart of the Terai, sharing the secrets of the forest and continuing his legacy of conservation through storytelling.',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800&auto=format&fit=crop',
  }
];

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <main className="min-h-screen bg-ink pt-32 pb-32">
      
      {/* Hero */}
      <section className="container mx-auto px-6 mb-32 flex flex-col items-center text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-6"
        >
          The Story
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-heading text-cream leading-tight max-w-4xl"
        >
          Two decades documenting the untamed.
        </motion.h1>
      </section>

      {/* Timeline Section */}
      <section ref={containerRef} className="relative container mx-auto px-6">
        
        {/* The glowing center line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-moss/30 -translate-x-1/2">
          <motion.div 
            className="absolute top-0 left-0 w-full bg-gold shadow-[0_0_15px_rgba(205,154,53,0.8)]"
            style={{ height: lineHeight }}
          />
        </div>

        <div className="flex flex-col gap-32 relative z-10">
          {MILESTONES.map((milestone, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={milestone.year} 
                className={`flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-16 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                
                {/* Content Side */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className={`w-full md:w-5/12 flex flex-col ${
                    isEven ? 'md:items-end md:text-right' : 'md:items-start md:text-left'
                  } pl-12 md:pl-0`}
                >
                  <span className="text-5xl md:text-7xl font-heading text-moss/50 mb-4">{milestone.year}</span>
                  <h3 className="text-2xl md:text-4xl font-heading text-cream mb-4">{milestone.title}</h3>
                  <p className="text-cream/70 font-sans leading-relaxed text-base max-w-sm">
                    {milestone.description}
                  </p>
                </motion.div>

                {/* Timeline Node */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-ink border-2 border-gold z-20" />

                {/* Image Side */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full md:w-5/12 pl-12 md:pl-0"
                >
                  <div className="aspect-[4/3] w-full bg-jungle rounded-lg overflow-hidden border-4 border-moss/20">
                    <img 
                      src={milestone.image} 
                      alt={milestone.title} 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                    />
                  </div>
                </motion.div>

              </div>
            );
          })}
        </div>

      </section>
    </main>
  );
}
