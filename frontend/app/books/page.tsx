'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const BOOKS = [
  {
    id: 'tarai-journal',
    title: 'The Tarai Journal',
    subtitle: 'A Decade in the Tall Grass',
    description: 'The definitive field notes from 2004 to 2014, chronicling the early days of documenting Dudhwa and Pilibhit.',
    cover: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop',
    color: 'bg-moss',
  },
  {
    id: 'swamp-tigers',
    title: 'Ghosts of the Swamp',
    subtitle: 'The Amphibious Tigers of Pilibhit',
    description: 'A focused study on the unique behavioral adaptations of the tigers living in the marshlands of the Terai.',
    cover: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=600&auto=format&fit=crop',
    color: 'bg-jungle',
  },
  {
    id: 'beyond-borders',
    title: 'Beyond Borders',
    subtitle: 'The Nepal-India Ecosystem',
    description: 'An exploration of how wildlife, particularly the one-horned rhinoceros, navigates the political boundaries of the forest.',
    cover: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop',
    color: 'bg-rust/80',
  }
];

export default function BooksPage() {
  return (
    <main className="min-h-screen bg-ink pt-32 pb-32 overflow-hidden">
      
      {/* Hero */}
      <section className="container mx-auto px-6 mb-24 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-6"
        >
          Legacy Literature
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-heading text-cream mb-6"
        >
          Field Notes & Journals
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-cream/70 font-sans max-w-2xl mx-auto"
        >
          Siddharth’s written works are essential reading for anyone seeking to understand the soul of the forest. Hover over the covers to explore the archives.
        </motion.p>
      </section>

      {/* 3D Bookshelf */}
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 max-w-6xl mx-auto perspective-1000">
          {BOOKS.map((book, index) => (
            <BookCard key={book.id} book={book} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}

// Separate component for the 3D mouse tracking logic
function BookCard({ book, index }: { book: any, index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="flex flex-col items-center group perspective-1000"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className={`w-[280px] aspect-[2/3] ${book.color} rounded-r-lg shadow-2xl relative cursor-pointer border-l-8 border-ink/40 mb-12`}
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center rounded-r-lg opacity-40 mix-blend-overlay pointer-events-none" />
        
        {/* Book Spine */}
        <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/60 to-transparent pointer-events-none" />
        
        {/* Cover Content */}
        <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 text-cream pointer-events-none" style={{ transform: 'translateZ(30px)' }}>
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold text-center">Field Notes</p>
          <div className="text-center">
            <h3 className="font-heading text-3xl mb-2">{book.title}</h3>
            <p className="font-sans text-[10px] tracking-widest text-cream/70 uppercase">Siddharth Singh</p>
          </div>
        </div>
        
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none rounded-r-lg" style={{ transform: 'translateZ(1px)' }} />
      </motion.div>

      {/* Book Info below */}
      <div className="text-center max-w-[280px]">
        <h4 className="text-xl font-heading text-cream mb-2 group-hover:text-gold transition-colors">{book.title}</h4>
        <p className="text-xs text-gold font-sans tracking-widest uppercase mb-4">{book.subtitle}</p>
        <p className="text-sm text-cream/60 font-sans line-clamp-3">{book.description}</p>
        <button className="mt-6 text-cream font-sans uppercase tracking-widest text-[10px] border-b border-moss hover:border-gold pb-1 transition-colors">
          View Book Details
        </button>
      </div>
    </motion.div>
  );
}
