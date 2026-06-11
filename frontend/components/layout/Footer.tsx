import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-moss/30 pt-20 pb-10 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-heading text-3xl text-cream mb-4">Siddharth Singh</h3>
            <p className="font-sans text-cream/60 max-w-sm mb-8 leading-relaxed">
              Wildlife photographer, author, and specialist in the flora and fauna of the Terai. 
              Join me on an expedition to experience the true wild.
            </p>
            <a href="mailto:hello@siddharthsingh.in" className="text-gold font-sans uppercase tracking-widest text-sm border-b border-gold pb-1 hover:text-cream hover:border-cream transition-colors">
              Enquire Now
            </a>
          </div>

          {/* Links Col */}
          <div className="col-span-1">
            <h4 className="font-sans text-xs tracking-[0.2em] text-cream/40 uppercase mb-6">Explore</h4>
            <ul className="flex flex-col gap-4">
              {[{name: 'About', href: '/about'}, {name: 'The Terai', href: '/the-terai'}, {name: 'Expeditions', href: '/expeditions'}, {name: 'Field Notes', href: '/books'}].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-cream/80 hover:text-gold transition-colors font-sans text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials Col */}
          <div className="col-span-1">
            <h4 className="font-sans text-xs tracking-[0.2em] text-cream/40 uppercase mb-6">Connect</h4>
            <ul className="flex flex-col gap-4">
              {['Instagram', 'Twitter', 'Facebook', 'LinkedIn'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-cream/80 hover:text-gold transition-colors font-sans text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-moss/30 text-xs text-cream/40 font-sans tracking-widest uppercase">
          <p>&copy; {new Date().getFullYear()} Siddharth Singh. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Massive Watermark */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/4 w-[120%] flex justify-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <span className="text-[20vw] font-heading font-bold whitespace-nowrap text-cream leading-none tracking-tighter">
          SID IN THE WILD
        </span>
      </div>
    </footer>
  );
}
