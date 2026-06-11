import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-ink pt-32 pb-32">
      <div className="container mx-auto px-6 max-w-3xl">
        <p className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-4">Legal</p>
        <h1 className="text-4xl md:text-6xl font-heading text-cream mb-12">Privacy Policy</h1>
        
        <div className="prose prose-invert font-sans text-cream/70 space-y-8 leading-relaxed">
          <section>
            <h2 className="text-xl font-heading text-cream mb-3">Information We Collect</h2>
            <p>When you use the enquiry form on this website, we collect the name, email address, and message you provide. This information is used solely to respond to your inquiry and is never sold or shared with third parties.</p>
          </section>
          <section>
            <h2 className="text-xl font-heading text-cream mb-3">Cookies & Analytics</h2>
            <p>This site uses basic analytics (Vercel Analytics) to understand traffic patterns. No personally identifiable information is stored in cookies. You may disable cookies in your browser settings.</p>
          </section>
          <section>
            <h2 className="text-xl font-heading text-cream mb-3">Photography & Images</h2>
            <p>All photographs on this website are the exclusive property of Siddharth Singh unless otherwise credited. Reproduction or use of any image without written permission is prohibited.</p>
          </section>
          <section>
            <h2 className="text-xl font-heading text-cream mb-3">Contact</h2>
            <p>For any privacy-related inquiries, please contact us at <a href="mailto:hello@siddharthsingh.in" className="text-gold hover:text-cream transition-colors">hello@siddharthsingh.in</a>.</p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-moss/30">
          <Link href="/" className="text-cream/50 hover:text-gold font-sans text-xs tracking-widest uppercase transition-colors">&larr; Back to Home</Link>
        </div>
      </div>
    </main>
  );
}
