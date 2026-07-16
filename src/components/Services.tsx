import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../data';
import * as LucideIcons from 'lucide-react';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'photography' | 'design' | 'production'>('all');

  const filteredServices = activeCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(service => service.category === activeCategory);

  // Dynamic Lucide Icon mapping safely
  const renderIcon = (iconName: string) => {
    // Lookup the icon in Lucide
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6 text-brand-cyan group-hover:scale-110 transition-transform duration-500" />;
    }
    return <LucideIcons.Camera className="w-6 h-6 text-brand-cyan" />;
  };

  return (
    <section id="services" className="relative py-24 bg-[#020510] overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-[20%] left-[-15%] w-[40rem] h-[40rem] bg-brand-cyan/5 blur-[160px] rounded-full" />
      <div className="absolute bottom-[20%] right-[-15%] w-[35rem] h-[35rem] bg-brand-blue/5 blur-[160px] rounded-full animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-brand-cyan uppercase tracking-[0.3em] font-semibold"
          >
            Our Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            Futuristic <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white">Creative Services</span>
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-xl font-light">
            We provide high-fidelity visuals, layout designs, and luxury cinematic solutions customized to archive milestones into aesthetic portfolios.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full mt-2" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {(['all', 'photography', 'production', 'design'] as const).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                activeCategory === category
                  ? 'bg-brand-cyan text-brand-dark border-brand-cyan shadow-[0_0_15px_rgba(0,229,255,0.3)]'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10'
              }`}
            >
              {category === 'all' ? 'All Services' : category}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredServices.map((service, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              key={service.id}
              className="glass-card glass-card-hover p-8 border border-white/5 flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-5 text-left">
                {/* Icon box */}
                <div className="relative inline-flex p-3.5 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/20 group-hover:border-brand-cyan/50 transition-all duration-500 shadow-md">
                  {renderIcon(service.iconName)}
                  <div className="absolute inset-0 bg-brand-cyan/20 blur-md rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                {/* Title */}
                <h3 className="font-display text-xl font-bold text-white tracking-wide group-hover:text-brand-cyan transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              {/* Card Footer detail */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-500 group-hover:text-brand-cyan/80 transition-colors duration-300">
                <span className="uppercase tracking-widest">{service.category} DIVISION</span>
                <span className="group-hover:translate-x-1.5 transition-transform duration-300 font-bold">→</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
