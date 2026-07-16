import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import AlbumCoverGallery from './components/AlbumCoverGallery';
import Offers from './components/Offers';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'albums', 'offers', 'stay-synced', 'contact'];
      const scrollPosition = window.scrollY + 160; // Offset for header active check

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030712] text-white selection:bg-brand-cyan selection:text-brand-dark overflow-x-hidden">
      
      {/* Sticky Navigation Header */}
      <Header activeSection={activeSection} />

      {/* Floating global ambient neon blurs in background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[10%] left-[-20%] w-[50rem] h-[50rem] bg-brand-cyan/5 blur-[200px] rounded-full animate-pulse-glow" />
        <div className="absolute bottom-[10%] right-[-20%] w-[45rem] h-[45rem] bg-brand-blue/5 blur-[200px] rounded-full animate-pulse-glow-delayed" />
      </div>

      {/* Main Structural Page Flow */}
      <main className="relative z-10">
        <Hero />
        
        {/* About Studio */}
        <About />

        {/* Services Grid */}
        <Services />

        {/* Album Cover Gallery */}
        <AlbumCoverGallery />

        {/* Offers & Pricing Packages */}
        <Offers />

        {/* Split Contact Form with HUD tracker */}
        <Contact />
      </main>

      {/* Glass Footer */}
      <Footer />

    </div>
  );
}
