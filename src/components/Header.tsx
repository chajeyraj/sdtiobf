import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Albums', href: '#albums' },
    { name: 'Offers', href: '#offers' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-4 bg-brand-dark/40 backdrop-blur-md border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="flex items-center gap-2 group">
            <Logo size="sm" className="drop-shadow-[0_0_10px_rgba(226,186,110,0.3)] transition-transform duration-300 group-hover:scale-110" />
            <span className="font-display text-xl font-bold tracking-[0.2em] text-white uppercase bg-clip-text">
              Bright<span className="text-brand-cyan font-light">Focus</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                    isActive
                      ? 'text-brand-cyan bg-white/5 border border-brand-cyan/20 shadow-[0_0_15px_rgba(0,229,255,0.1)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>



          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-white hover:border-brand-cyan/50 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden bg-brand-dark/95 backdrop-blur-xl flex flex-col justify-center px-8 py-20"
          >
            {/* Background glowing particles */}
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-brand-cyan/10 blur-[100px] rounded-full animate-pulse-glow" />
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-brand-blue/10 blur-[100px] rounded-full animate-pulse-glow-delayed" />

            <nav className="flex flex-col gap-5 text-center relative z-10">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <motion.a
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className={`text-base font-display font-medium tracking-[0.2em] uppercase py-2 border-b transition-colors ${
                      isActive
                        ? 'text-brand-cyan border-brand-cyan/30 neon-text-glow'
                        : 'text-gray-400 border-white/5 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </motion.a>
                );
              })}

            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
