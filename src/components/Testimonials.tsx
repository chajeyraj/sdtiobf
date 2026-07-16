import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="relative py-24 bg-[#020510] overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-[25%] left-[-15%] w-[40rem] h-[40rem] bg-brand-cyan/5 blur-[150px] rounded-full animate-pulse-glow" />
      <div className="absolute bottom-[25%] right-[-15%] w-[35rem] h-[35rem] bg-brand-blue/5 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-brand-cyan uppercase tracking-[0.3em] font-semibold"
          >
            Client Appraisals
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white">Clients Echo</span>
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-xl font-light">
            Read the testimonies of high-profile couples, directors, and artists who commissioned AURA to immortalize their creative narratives.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full mt-2" />
        </div>

        {/* Testimonials Slider Enclosure */}
        <div className="max-w-4xl mx-auto relative px-4 md:px-12">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="glass-card p-8 md:p-14 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] text-left flex flex-col md:flex-row gap-8 items-center relative overflow-hidden group"
            >
              {/* Giant floating background quotes */}
              <Quote className="absolute top-6 right-8 w-28 h-28 text-white/5 pointer-events-none group-hover:text-brand-cyan/5 transition-colors duration-500" />
              
              {/* Client Photo Frame */}
              <div className="relative shrink-0">
                {/* Glow outline wrapper */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan to-brand-blue rounded-full blur-md opacity-60" />
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-brand-cyan shadow-xl bg-brand-dark">
                  <img
                    src={current.imageUrl}
                    alt={current.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Review Content */}
              <div className="space-y-4 flex-1">
                {/* Stars Indicator */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#ffc107] fill-[#ffc107] filter drop-shadow-[0_0_5px_rgba(255,193,7,0.5)]" />
                  ))}
                </div>

                {/* Content quotation */}
                <blockquote className="text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed font-light italic">
                  "{current.content}"
                </blockquote>

                {/* Author Credentials */}
                <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <cite className="not-italic font-display text-base font-bold text-white tracking-wide">
                      {current.name}
                    </cite>
                    <span className="text-xs text-brand-cyan font-mono block sm:inline sm:ml-2.5 sm:pl-2.5 sm:border-l sm:border-white/15">
                      {current.role}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">Commission Verified</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Chevron Paddles */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3.5 rounded-xl border border-white/10 bg-brand-dark/45 text-white hover:border-brand-cyan/40 hover:text-brand-cyan transition-all duration-300"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Slider Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'bg-brand-cyan w-6 shadow-[0_0_8px_rgba(0,229,255,0.4)]'
                      : 'bg-white/15 hover:bg-white/30'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3.5 rounded-xl border border-white/10 bg-brand-dark/45 text-white hover:border-brand-cyan/40 hover:text-brand-cyan transition-all duration-300"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
