'use client';

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';

const FALLBACK_BOOKS = [
  { id: 'tarai-journal', title: 'The Tarai Journal', subtitle: 'A Decade in the Tall Grass', year: '2015', description: 'Field notes from 2004 to 2014, chronicling the early days of documenting Dudhwa and Pilibhit. A blend of naturalist observation and personal memoir.', cover: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop', color: 'bg-moss', excerpt: 'The tiger moved through the tall grass in a way that suggested absolute ownership. I lowered the camera and simply watched.', buyLinks: [{ label: 'Amazon India', url: '#' }, { label: 'Flipkart', url: '#' }] },
  { id: 'swamp-tigers', title: 'Ghosts of the Swamp', subtitle: 'The Amphibious Tigers of Pilibhit', year: '2019', description: 'A focused study on the unique behavioral adaptations of the tigers living in the marshlands of the Terai. What happens when the king of the jungle learns to swim?', cover: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=600&auto=format&fit=crop', color: 'bg-jungle', excerpt: "She entered the water without hesitation — a 180-kg apex predator, submerged to her shoulders, moving through the marsh with a grace that defied expectation.", buyLinks: [{ label: 'Amazon India', url: '#' }, { label: 'Direct Order', url: '#' }] },
  { id: 'beyond-borders', title: 'Beyond Borders', subtitle: 'The Nepal-India Ecosystem', year: '2023', description: 'An exploration of how wildlife navigates political boundaries. A story of conservation, hope, and the stubbornness of life.', cover: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop', color: 'bg-rust/80', excerpt: "The rhino crossed the invisible line between India and Nepal at approximately 6:40 in the morning. She did not pause. She did not know.", buyLinks: [{ label: 'Amazon India', url: '#' }, { label: 'Amazon UK', url: '#' }] },
];

export default function BooksClient({ initialBooks }: { initialBooks?: any[] }) {
  const booksToDisplay = initialBooks && initialBooks.length > 0 ? initialBooks.map((book, index) => ({
    ...book,
    color: ['bg-moss', 'bg-jungle', 'bg-rust/80'][index % 3]
  })) : FALLBACK_BOOKS;

  const [excerptBook, setExcerptBook] = useState<typeof FALLBACK_BOOKS[0] | null>(null);

  return (
    <main className="min-h-screen bg-ink pt-32 pb-32 overflow-hidden">
      <section className="container mx-auto px-6 mb-24 text-center">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-6">Legacy Literature</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-5xl md:text-7xl font-heading text-cream mb-6">Field Notes &amp; Journals</motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-cream/70 font-sans max-w-2xl mx-auto leading-relaxed">Siddharth's written works are essential reading for anyone seeking to understand the soul of the forest. Hover the covers for a 3D preview.</motion.p>
      </section>

      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 max-w-6xl mx-auto">
          {booksToDisplay.map((book, index) => (
            <BookCard key={book.id} book={book} index={index} onExcerpt={() => setExcerptBook(book)} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 mt-32 max-w-3xl text-center">
        <div className="border-t border-moss/30 pt-20">
          <p className="text-4xl font-heading text-moss/30 leading-none mb-4">"</p>
          <p className="text-xl md:text-2xl font-heading text-cream/80 italic leading-relaxed">Siddharth Singh has produced a body of work that will define our understanding of the Terai for generations.</p>
          <p className="text-cream/40 font-sans text-sm tracking-widest uppercase mt-6">— Sanctuary Asia</p>
        </div>
      </section>

      <AnimatePresence>
        {excerptBook && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-6" onClick={() => setExcerptBook(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}
              className="relative max-w-2xl w-full bg-jungle border border-moss/40 rounded-lg p-10 md:p-14" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setExcerptBook(null)} className="absolute top-6 right-6 text-cream/50 hover:text-cream transition-colors"><X size={22} /></button>
              <p className="text-gold font-sans text-xs tracking-[0.3em] uppercase mb-2">{excerptBook.subtitle}</p>
              <h3 className="font-heading text-3xl text-cream mb-8">{excerptBook.title}</h3>
              <p className="text-6xl font-heading text-moss/40 leading-none mb-2">"</p>
              <p className="font-heading text-xl text-cream/90 italic leading-relaxed mb-8">{excerptBook.excerpt}</p>
              <div className="border-t border-moss/30 pt-6 flex flex-wrap gap-3">
                {excerptBook.buyLinks?.map((link: any) => (
                  <a key={link.label} href={link.url} className="px-6 py-2.5 border border-gold text-gold font-sans text-xs tracking-widest uppercase hover:bg-gold hover:text-ink transition-colors duration-300">{link.label}</a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function BookCard({ book, index, onExcerpt }: { book: typeof FALLBACK_BOOKS[0]; index: number; onExcerpt: () => void }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['15deg', '-15deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-15deg', '15deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: index * 0.2 }} className="flex flex-col items-center group">
      <motion.div onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`w-[260px] aspect-[2/3] ${book.color} rounded-r-lg shadow-2xl relative cursor-pointer border-l-8 border-ink/40 mb-10`}>
        <div className="absolute inset-0 rounded-r-lg opacity-40 mix-blend-overlay pointer-events-none" style={{ backgroundImage: `url(${book.cover})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/60 to-transparent pointer-events-none" />
        <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 text-cream pointer-events-none" style={{ transform: 'translateZ(30px)' }}>
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold text-center">Field Notes · {book.year}</p>
          <div className="text-center">
            <h3 className="font-heading text-3xl mb-2">{book.title}</h3>
            <div className="w-10 h-[1px] bg-gold mx-auto mb-3" />
            <p className="font-sans text-[10px] tracking-widest text-cream/70 uppercase">Siddharth Singh</p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none rounded-r-lg" style={{ transform: 'translateZ(1px)' }} />
      </motion.div>
      <div className="text-center max-w-[260px]">
        <h4 className="text-xl font-heading text-cream mb-1 group-hover:text-gold transition-colors">{book.title}</h4>
        <p className="text-xs text-gold font-sans tracking-widest uppercase mb-4">{book.subtitle}</p>
        <p className="text-sm text-cream/60 font-sans line-clamp-3 leading-relaxed mb-6">{book.description}</p>
        <div className="flex flex-col gap-2">
          <button onClick={onExcerpt} className="w-full py-2.5 border border-moss/50 text-cream/80 font-sans uppercase tracking-widest text-[10px] hover:border-gold hover:text-gold transition-colors">Read Excerpt</button>
          {book.buyLinks.map((link) => (
            <a key={link.label} href={link.url} className="block w-full py-2.5 bg-gold text-ink font-sans uppercase tracking-widest text-[10px] font-semibold hover:bg-cream transition-colors text-center">{link.label}</a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
