'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const TESTIMONIALS = [
  {
    quote: "Siddharth's knowledge of Dudhwa is unparalleled. Within hours of entering the forest, we had our first tiger sighting. It was a masterclass in patience and field craft.",
    author: "James H.",
    location: "London, UK",
    expedition: "Dudhwa Winter Safari, 2025",
  },
  {
    quote: "I've done safaris across Africa, but nothing prepared me for the Terai with Sid. The intimacy of the small group, the depth of knowledge — it's a completely different experience.",
    author: "Meera S.",
    location: "Singapore",
    expedition: "Pilibhit Spring Expedition, 2025",
  },
  {
    quote: "The swamp tiger images I captured on this expedition have been published in Sanctuary Asia. I owe that entirely to Siddharth's guidance and his intimate knowledge of these animals.",
    author: "Rahul P.",
    location: "Mumbai, India",
    expedition: "Nepal Terai Expedition, 2024",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval>>(null);

  useEffect(() => {
    if (!isAutoplay) return;
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isAutoplay, current]);

  const goTo = (i: number) => {
    setCurrent(i);
    setIsAutoplay(false);
    setTimeout(() => setIsAutoplay(true), 8000);
  };

  return (
    <section className="py-32 border-t border-moss/30 bg-jungle relative overflow-hidden">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gold font-sans uppercase tracking-[0.3em] text-sm text-center mb-4"
        >
          From the Field
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-heading text-cream text-center mb-20"
        >
          What Travellers Say
        </motion.h2>

        <div className="relative max-w-4xl mx-auto">
          {/* Quote mark */}
          <div className="absolute -top-10 left-0 text-[10rem] font-heading text-moss/20 leading-none select-none pointer-events-none">"</div>

          <div className="relative min-h-[16rem] flex items-center">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{ opacity: i === current ? 1 : 0, y: i === current ? 0 : 20 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className={`absolute inset-0 flex flex-col items-start justify-center ${i === current ? 'pointer-events-auto' : 'pointer-events-none'}`}
              >
                <p className="text-xl md:text-2xl text-cream/90 font-heading italic leading-relaxed mb-8 pl-4">
                  {t.quote}
                </p>
                <div className="pl-4 border-l-2 border-gold">
                  <p className="font-sans text-cream font-semibold text-sm tracking-widest uppercase">{t.author}</p>
                  <p className="font-sans text-cream/50 text-xs tracking-wider">{t.location} — {t.expedition}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation dots */}
          <div className="flex gap-3 mt-12 pl-4">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                id={`testimonial-dot-${i}`}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => goTo(i)}
                className={`transition-all duration-500 rounded-full ${
                  i === current
                    ? 'w-8 h-1.5 bg-gold'
                    : 'w-1.5 h-1.5 bg-moss hover:bg-cream/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
