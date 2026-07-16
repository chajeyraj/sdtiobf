import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Aperture, Layers, Sparkles } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#020510]"
    >
      {/* Cinematic Glowing Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-brand-cyan/10 blur-[150px] rounded-full animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-brand-blue/15 blur-[160px] rounded-full animate-pulse-glow-delayed" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-brand-royal/10 blur-[120px] rounded-full animate-pulse" />

      {/* Futuristic Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:32px_32px] opacity-70" 
        style={{ maskImage: 'radial-gradient(ellipse at center, black, transparent)' }}
      />

      {/* Floating Glass Shapes in background */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[20%] left-[8%] w-16 h-16 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-[25%] left-[45%] w-20 h-20 rounded-full bg-white/5 border border-white/10 backdrop-blur-md hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, -25, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-[15%] right-[15%] w-12 h-12 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md hidden lg:block"
      />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-8 text-left">
          {/* Studio Tagline Accent */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 shadow-[0_0_15px_rgba(0,229,255,0.1)] text-brand-cyan text-xs font-semibold tracking-[0.2em] uppercase font-mono"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Futuristic Creative Studio</span>
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]"
            >
              Capturing <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white">Moments</span>,
              <br />
              Creating <span className="text-brand-cyan neon-text-glow">Memories</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl font-light leading-relaxed"
            >
              We are a luxury visual agency specializing in high-end wedding cinematography, 
              fine-art drone photography, bespoke album curation, and futuristic digital designs. 
              Translating real emotions into cinematic legacies.
            </motion.p>
          </div>

          {/* Interactive Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScrollTo('#albums')}
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 w-full sm:w-auto rounded-2xl text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-brand-cyan to-brand-blue text-brand-dark transition-all duration-300 shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_35px_rgba(0,229,255,0.65)] hover:scale-[1.02] active:scale-[0.98]"
            >
              View Portfolio
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollTo('#contact')}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 w-full sm:w-auto rounded-2xl text-xs font-bold uppercase tracking-widest bg-white/5 border border-white/10 hover:border-brand-cyan/40 text-white hover:bg-white/10 transition-all duration-300"
            >
              Contact Us
            </button>
          </motion.div>

          {/* Micro stats banner */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="pt-6 grid grid-cols-3 gap-6 border-t border-white/5 w-full text-left"
          >
            <div>
              <p className="font-display text-2xl font-bold text-white tracking-tight">10+</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono mt-0.5">Years Experience</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white tracking-tight">450+</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono mt-0.5">Legacy Clients</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white tracking-tight">99%</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono mt-0.5">Satisfaction</p>
            </div>
          </motion.div>
        </div>

        {/* Right Side Glass Collage Mockup */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative w-full max-w-[380px] sm:max-w-[420px]"
          >
            {/* Blue glowing borders around the frame */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/20 to-brand-blue/10 rounded-[28px] blur-xl opacity-80" />

            {/* Main Premium Glass Frame */}
            <div className="relative glass-card p-4 border border-white/10 flex flex-col shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)]">
              {/* Image Container with Custom Perspective */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600"
                  alt="AURA Luxury Portrait"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                
                {/* HUD Overlay graphics */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-brand-dark/20 flex flex-col justify-between p-5">
                  <div className="flex justify-between items-start">
                    <span className="px-2.5 py-1 rounded bg-brand-dark/80 backdrop-blur border border-brand-cyan/20 font-mono text-[9px] text-brand-cyan tracking-widest uppercase">
                      LENS // F1.2 85MM
                    </span>
                    <Aperture className="w-5 h-5 text-brand-cyan/50 animate-spin" style={{ animationDuration: '20s' }} />
                  </div>
                  
                  <div className="space-y-1.5 text-left">
                    <p className="font-mono text-[9px] text-brand-cyan/80 tracking-widest uppercase">CAPTURED LEGACY</p>
                    <p className="font-display text-lg font-bold text-white tracking-wide">The Florence Vows</p>
                    <p className="text-[10px] text-gray-400">Archival Collection © 2026</p>
                  </div>
                </div>
              </div>

              {/* Lower HUD status indicators */}
              <div className="mt-4 flex justify-between items-center px-1 font-mono text-[9px] text-gray-500">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-ping" />
                  <span className="uppercase tracking-widest">CAMERA REC</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="tracking-widest">ISO 100</span>
                  <span className="text-gray-700">|</span>
                  <span className="tracking-widest">1/250s</span>
                </div>
              </div>
            </div>

            {/* Overlapping Floating Small Glass Cards */}
            <motion.div
              animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -left-8 glass-card p-2.5 max-w-[130px] border border-brand-cyan/20 hidden sm:block shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-brand-dark">
                <img
                  src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=300"
                  alt="Couple"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-mono text-[8px] text-brand-cyan text-center mt-1.5 font-bold tracking-widest uppercase">CINEMA HD</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0], x: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-6 -right-8 glass-card p-2.5 max-w-[140px] border border-white/10 hidden sm:block shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <div className="aspect-video rounded-lg overflow-hidden bg-brand-dark">
                <img
                  src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=300"
                  alt="Drone"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-mono text-[8px] text-gray-400 text-center mt-1.5 tracking-widest uppercase">DRONE VIEW</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
