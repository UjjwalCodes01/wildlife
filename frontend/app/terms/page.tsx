import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-ink pt-32 pb-32">
      <div className="container mx-auto px-6 max-w-3xl">
        <p className="text-gold font-sans uppercase tracking-[0.3em] text-sm mb-4">Legal</p>
        <h1 className="text-4xl md:text-6xl font-heading text-cream mb-12">Terms of Service</h1>

        <div className="prose prose-invert font-sans text-cream/70 space-y-8 leading-relaxed">
          <section>
            <h2 className="text-xl font-heading text-cream mb-3">Expedition Bookings</h2>
            <p>All expedition bookings are subject to availability and confirmed only upon receipt of a deposit and a signed booking form. Prices are confirmed at the time of booking. The full balance is due 60 days before the expedition departure date.</p>
          </section>
          <section>
            <h2 className="text-xl font-heading text-cream mb-3">Cancellation Policy</h2>
            <p>Cancellations made more than 60 days before departure will receive a full refund less a 15% administration fee. Cancellations within 60 days are non-refundable but may be transferred to a future expedition at Siddharth's discretion.</p>
          </section>
          <section>
            <h2 className="text-xl font-heading text-cream mb-3">Wildlife & Safety</h2>
            <p>Wildlife sightings cannot be guaranteed. Participants must follow all safety instructions provided by the guide. Siddharth Singh and associated partners accept no liability for injury, illness, or loss of property during an expedition.</p>
          </section>
          <section>
            <h2 className="text-xl font-heading text-cream mb-3">Intellectual Property</h2>
            <p>All website content, including text and photographs, is protected under copyright. No material may be reproduced without written permission from Siddharth Singh.</p>
          </section>
          <section>
            <h2 className="text-xl font-heading text-cream mb-3">Contact</h2>
            <p>For any questions about these terms, please contact <a href="mailto:hello@siddharthsingh.in" className="text-gold hover:text-cream transition-colors">hello@siddharthsingh.in</a>.</p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-moss/30">
          <Link href="/" className="text-cream/50 hover:text-gold font-sans text-xs tracking-widest uppercase transition-colors">&larr; Back to Home</Link>
        </div>
      </div>
    </main>
  );
}
