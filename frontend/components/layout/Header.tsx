'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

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
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b ${
          scrolled || mobileOpen
            ? 'bg-ink/95 backdrop-blur-md border-moss/30 py-4'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="group flex flex-col z-10">
            <span className="font-heading text-2xl text-cream group-hover:text-gold transition-colors tracking-wide">
              Siddharth Singh
            </span>
            <span className="font-sans text-[10px] tracking-[0.4em] text-cream/50 uppercase">
              Sid in the Wild
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link key={link.name} href={link.href} className="relative group">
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

          {/* Mobile Hamburger */}
          <button
            id="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            className="md:hidden text-cream p-2 z-10 relative"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="block h-[1.5px] w-full bg-cream origin-center"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block h-[1.5px] w-full bg-cream"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="block h-[1.5px] w-full bg-cream origin-center"
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-ink/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              className="fixed top-0 right-0 bottom-0 w-[80vw] max-w-sm bg-ink border-l border-moss/30 z-50 flex flex-col justify-center px-10 md:hidden"
            >
              <div className="flex flex-col gap-8">
                {NAV_LINKS.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 + 0.1 }}
                    >
                      <Link
                        href={link.href}
                        className={`font-heading text-4xl transition-colors ${
                          isActive ? 'text-gold' : 'text-cream hover:text-gold'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-12 left-10"
              >
                <p className="text-cream/40 font-sans text-xs tracking-widest uppercase mb-3">Connect</p>
                <div className="flex gap-4">
                  {['Instagram', 'Twitter'].map((s) => (
                    <a key={s} href="#" className="text-cream/60 hover:text-gold font-sans text-xs tracking-widest uppercase transition-colors">
                      {s}
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
