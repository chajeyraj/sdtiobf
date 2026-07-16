import React from 'react';
import { Instagram, Twitter, Linkedin, ArrowUp, Mail, Shield } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative bg-[#020510] border-t border-white/5 py-16 overflow-hidden">
      {/* Background glowing particles */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-blue/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 text-left mb-12">
        
        {/* Col 1: Logo & Brief */}
        <div className="md:col-span-4 space-y-6">
          <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="flex items-center gap-2 group inline-block">
            <Logo size="sm" className="drop-shadow-[0_0_10px_rgba(226,186,110,0.3)] transition-transform duration-300 group-hover:scale-110" />
            <span className="font-display text-lg font-bold tracking-[0.2em] text-white uppercase">
              Bright<span className="text-brand-cyan font-light">Focus</span>
            </span>
          </a>
          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light max-w-sm">
            Bespoke fine-art cinematography and photography curated to preserve your raw human spirit in modern digital and print archives. Elevating simple memories into cinematic legacies.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-brand-cyan text-gray-400 hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300 shadow-md"
              aria-label="Instagram link"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-brand-cyan text-gray-400 hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300 shadow-md"
              aria-label="Twitter link"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-brand-cyan text-gray-400 hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300 shadow-md"
              aria-label="Linkedin link"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="md:col-span-2.5 space-y-5">
          <h4 className="font-display text-sm font-bold tracking-wider text-white uppercase">Navigate</h4>
          <nav className="flex flex-col gap-3 font-sans text-xs text-gray-400">
            <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="hover:text-brand-cyan transition-colors">Home Studio</a>
            <a href="#about" onClick={(e) => handleScrollTo(e, '#about')} className="hover:text-brand-cyan transition-colors">Legacy Story</a>
            <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="hover:text-brand-cyan transition-colors">Services</a>
            <a href="#albums" onClick={(e) => handleScrollTo(e, '#albums')} className="hover:text-brand-cyan transition-colors">Album Covers</a>
          </nav>
        </div>

        {/* Col 3: Services Summary */}
        <div className="md:col-span-3 space-y-5">
          <h4 className="font-display text-sm font-bold tracking-wider text-white uppercase">Expertises</h4>
          <nav className="flex flex-col gap-3 font-sans text-xs text-gray-400">
            <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="hover:text-brand-cyan transition-colors">Wedding Photography</a>
            <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="hover:text-brand-cyan transition-colors">Wedding Cinematography</a>
            <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="hover:text-brand-cyan transition-colors">Drone Aerial 4K</a>
            <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="hover:text-brand-cyan transition-colors">Flushmount Album Design</a>
            <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="hover:text-brand-cyan transition-colors">Couture Branding</a>
          </nav>
        </div>

      </div>

      {/* Footer Bottom Credentials and scroll to top button */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Back to top Trigger button */}
        <button
          onClick={handleScrollToTop}
          className="order-last sm:order-first p-3.5 rounded-xl bg-white/5 border border-white/5 hover:border-brand-cyan text-gray-400 hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300 shadow-md group flex items-center gap-2 text-xs font-bold font-mono tracking-widest uppercase"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>

        <p className="text-gray-500 text-xs font-light font-sans text-center">
          © {new Date().getFullYear()} STUDIO BRIGHT FOCUS. All Rights Reserved. Crafted with absolute premium composition.
        </p>

        <div className="flex items-center gap-1.5 font-mono text-[9px] text-gray-500">
          <Shield className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
          <span>PROPRIETARY SOURCE PLATFORM</span>
        </div>
      </div>
    </footer>
  );
}
