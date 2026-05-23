'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ContactPage() {
  const [formState, setFormState] = useState('idle'); // idle, submitting, success

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <main className="min-h-screen bg-ink flex flex-col md:flex-row">
      
      {/* Left Form Side */}
      <div className="w-full md:w-1/2 min-h-screen flex items-center justify-center p-6 md:p-16 relative z-10 pt-32 md:pt-16">
        <div className="w-full max-w-md">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-sm font-sans uppercase tracking-[0.3em] text-gold mb-4">Connect</h1>
            <h2 className="text-4xl md:text-6xl font-heading text-cream mb-8 leading-tight">
              Begin the<br/>Expedition
            </h2>
            <p className="text-cream/70 font-sans mb-12 leading-relaxed">
              For print inquiries, private expeditions, or editorial assignments, please leave a message below.
            </p>
          </motion.div>

          {formState === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 border border-moss/30 bg-jungle/50 backdrop-blur rounded-lg text-center"
            >
              <h3 className="text-2xl font-heading text-gold mb-4">Message Received</h3>
              <p className="text-cream/70 font-sans">
                Thank you for reaching out. Siddharth will review your inquiry upon returning from the field.
              </p>
            </motion.div>
          ) : (
            <motion.form 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              onSubmit={handleSubmit} 
              className="flex flex-col gap-10"
            >
              
              <div className="relative group">
                <input 
                  type="text" 
                  id="name"
                  required
                  className="w-full bg-transparent border-b border-moss/50 py-3 text-cream font-sans focus:outline-none focus:border-gold transition-colors peer placeholder-transparent"
                  placeholder="Your Name"
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-0 top-3 text-cream/40 font-sans text-sm tracking-widest uppercase transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-gold peer-valid:-top-4 peer-valid:text-xs peer-valid:text-cream/40 cursor-text"
                >
                  Your Name
                </label>
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  id="email"
                  required
                  className="w-full bg-transparent border-b border-moss/50 py-3 text-cream font-sans focus:outline-none focus:border-gold transition-colors peer placeholder-transparent"
                  placeholder="Email Address"
                />
                <label 
                  htmlFor="email" 
                  className="absolute left-0 top-3 text-cream/40 font-sans text-sm tracking-widest uppercase transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-gold peer-valid:-top-4 peer-valid:text-xs peer-valid:text-cream/40 cursor-text"
                >
                  Email Address
                </label>
              </div>

              <div className="relative group">
                <select 
                  id="inquiry"
                  required
                  className="w-full bg-transparent border-b border-moss/50 py-3 text-cream font-sans focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-ink text-cream/40">Select Inquiry Type</option>
                  <option value="expedition" className="bg-ink">Private Expedition</option>
                  <option value="prints" className="bg-ink">Fine Art Prints</option>
                  <option value="editorial" className="bg-ink">Editorial / Media</option>
                  <option value="other" className="bg-ink">Other</option>
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-gold">
                  &#9662;
                </div>
              </div>

              <div className="relative group mt-4">
                <textarea 
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-moss/50 py-3 text-cream font-sans focus:outline-none focus:border-gold transition-colors peer placeholder-transparent resize-none"
                  placeholder="Your Message"
                />
                <label 
                  htmlFor="message" 
                  className="absolute left-0 top-3 text-cream/40 font-sans text-sm tracking-widest uppercase transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-gold peer-valid:-top-4 peer-valid:text-xs peer-valid:text-cream/40 cursor-text"
                >
                  Your Message
                </label>
              </div>

              <button 
                type="submit"
                disabled={formState === 'submitting'}
                className="self-start mt-4 group flex items-center gap-3 text-gold font-sans uppercase tracking-[0.2em] text-sm hover:text-cream transition-colors disabled:opacity-50"
              >
                <span className="border-b border-gold group-hover:border-cream pb-1 transition-colors">
                  {formState === 'submitting' ? 'Sending...' : 'Send Transmission'}
                </span>
                <span className="transform group-hover:translate-x-2 transition-transform">&rarr;</span>
              </button>

            </motion.form>
          )}

        </div>
      </div>

      {/* Right Image Side */}
      <div className="hidden md:block w-1/2 h-screen fixed right-0 top-0">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full h-full relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1200&auto=format&fit=crop" 
            alt="Tiger portrait" 
            className="w-full h-full object-cover grayscale opacity-80"
          />
          {/* Overlay gradient to blend edge */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink to-transparent" />
        </motion.div>
      </div>

    </main>
  );
}
