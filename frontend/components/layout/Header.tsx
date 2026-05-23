'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { name: 'About', href: '/about' },
  { name: 'The Terai', href: '/the-terai' },
  { name: 'Expeditions', href: '/expeditions' },
  { name: 'Field Notes', href: '/books' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b ${
        scrolled 
          ? 'bg-ink/80 backdrop-blur-md border-moss/30 py-4' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="group flex flex-col">
          <span className="font-heading text-2xl text-cream group-hover:text-gold transition-colors tracking-wide">
            Siddharth Singh
          </span>
          <span className="font-sans text-[10px] tracking-[0.4em] text-cream/50 uppercase">
            Sid in the Wild
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className="relative group"
              >
                <span className={`font-sans text-xs tracking-widest uppercase transition-colors ${
                  isActive ? 'text-gold' : 'text-cream/80 group-hover:text-cream'
                }`}>
                  {link.name}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="header-active-indicator"
                    className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gold"
                  />
                )}
                <div className={`absolute -bottom-2 left-0 right-0 h-[1px] bg-cream scale-x-0 group-hover:scale-x-100 transition-transform origin-left ${isActive ? 'hidden' : 'block'}`} />
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button (placeholder) */}
        <button className="md:hidden text-cream p-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </header>
  );
}
