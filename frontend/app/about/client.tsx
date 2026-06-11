'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';

const STATS = [
  { number: '20+', label: 'Years in the Field' },
  { number: '10,000+', label: 'International Publications' },
  { number: '4', label: 'Terai Regions Documented' },
  { number: '3', label: 'Published Books' },
];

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

export default function AboutPageClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <main className="min-h-screen bg-ink">
      {/* Hero */}
      <section className="relative h-[75vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=2560&auto=format&fit=crop" alt="Siddharth Singh in the Terai forest" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-6">The Story</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-5xl md:text-8xl font-heading text-cream leading-tight max-w-4xl">Two decades documenting the untamed.</motion.h1>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-moss/30 bg-jungle">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-moss/30">
            {STATS.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center justify-center py-10 px-6 text-center">
                <span className="font-heading text-4xl md:text-6xl text-gold mb-2">{stat.number}</span>
                <span className="font-sans text-xs tracking-widest uppercase text-cream/60">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Quote */}
      <section className="container mx-auto px-6 py-24 max-w-3xl text-center">
        <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-2xl md:text-3xl text-cream/90 italic leading-relaxed">
          "The Terai is not merely a place on a map. It is a living, breathing testament to the persistence of the wild — and I have dedicated my life to its documentation."
        </motion.p>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="font-sans text-cream/50 text-sm tracking-widest mt-6 uppercase">— Siddharth Singh</motion.p>
      </section>

      {/* Timeline */}
      <section ref={containerRef} className="relative container mx-auto px-6 pb-32">
        <div className="mb-16 text-center">
          <p className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-4">The Journey</p>
          <h2 className="text-4xl md:text-6xl font-heading text-cream">Milestones in the Field</h2>
        </div>
        <div className="absolute left-6 md:left-1/2 top-[15rem] bottom-0 w-[2px] bg-moss/30 -translate-x-1/2">
          <motion.div className="absolute top-0 left-0 w-full bg-gold shadow-[0_0_15px_rgba(205,154,53,0.8)]" style={{ height: lineHeight }} />
        </div>
        <div className="flex flex-col gap-32 relative z-10">
          {MILESTONES.map((milestone, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={milestone.year} className={`flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-16 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <motion.div initial={{ opacity: 0, x: isEven ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8 }}
                  className={`w-full md:w-5/12 flex flex-col ${isEven ? 'md:items-end md:text-right' : 'md:items-start md:text-left'} pl-12 md:pl-0`}>
                  <span className="text-5xl md:text-7xl font-heading text-moss/40 mb-4">{milestone.year}</span>
                  <h3 className="text-2xl md:text-4xl font-heading text-cream mb-4">{milestone.title}</h3>
                  <p className="text-cream/70 font-sans leading-relaxed text-base max-w-sm">{milestone.description}</p>
                </motion.div>
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-ink border-2 border-gold shadow-[0_0_12px_rgba(205,154,53,0.6)] z-20 flex-shrink-0" />
                <motion.div initial={{ opacity: 0, x: isEven ? 50 : -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8, delay: 0.2 }} className="w-full md:w-5/12 pl-12 md:pl-0">
                  <div className="aspect-[4/3] w-full bg-jungle rounded-lg overflow-hidden border-4 border-moss/20 group">
                    <img src={milestone.image} alt={milestone.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-moss/30 bg-jungle py-32">
        <div className="container mx-auto px-6 text-center">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-6xl font-heading text-cream mb-6">Join the next expedition.</motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-cream/70 font-sans text-lg mb-10 max-w-xl mx-auto">
            Limited to small, intimate groups. Experience the Terai through the lens of someone who knows it better than anyone.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.35 }} className="flex flex-wrap gap-4 justify-center">
            <Link href="/expeditions" className="px-10 py-4 bg-gold text-ink font-sans uppercase tracking-widest text-sm font-semibold hover:bg-cream transition-colors duration-300">View Expeditions</Link>
            <Link href="/contact" className="px-10 py-4 border border-cream/30 text-cream font-sans uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition-colors duration-300">Get in Touch</Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
