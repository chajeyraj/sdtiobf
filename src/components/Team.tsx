import React from 'react';
import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '../data';
import { Instagram, Twitter, Linkedin, Sparkles } from 'lucide-react';

export default function Team() {
  return (
    <section id="team" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-[25%] right-[-15%] w-[40rem] h-[40rem] bg-brand-cyan/5 blur-[150px] rounded-full" />
      <div className="absolute bottom-[25%] left-[-15%] w-[35rem] h-[35rem] bg-brand-blue/5 blur-[150px] rounded-full animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-brand-cyan uppercase tracking-[0.3em] font-semibold"
          >
            Creative Masterminds
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white">AURA Visionaries</span>
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-xl font-light">
            Our team is comprised of internationally recognized visual directors, fine-art curators, layout artisans, and drone aviators.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full mt-2" />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              key={member.id}
              className="group glass-card p-4 border border-white/5 hover:border-brand-cyan/30 transition-all duration-500 shadow-xl flex flex-col relative"
            >
              {/* Photo Frame with hidden hover slider */}
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-5 border border-white/5 bg-brand-dark">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Dark Vignette shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                {/* Glassy Social Links Slide Overlay */}
                <div className="absolute inset-0 bg-brand-dark/65 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center space-y-3.5 z-20">
                  <span className="font-mono text-[9px] text-brand-cyan uppercase tracking-widest font-bold flex items-center gap-1.5 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Connect direct
                  </span>
                  
                  <div className="flex items-center gap-3">
                    {member.socials.instagram && (
                      <a
                        href={member.socials.instagram}
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-white hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300 shadow-md"
                        aria-label="Instagram Profile"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                    {member.socials.twitter && (
                      <a
                        href={member.socials.twitter}
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-white hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300 shadow-md"
                        aria-label="Twitter Profile"
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                    )}
                    {member.socials.linkedin && (
                      <a
                        href={member.socials.linkedin}
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-white hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300 shadow-md"
                        aria-label="Linkedin Profile"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Text Block detailing role */}
              <div className="text-left px-1 space-y-1">
                <h4 className="font-display text-lg font-bold text-white group-hover:text-brand-cyan transition-colors duration-300">
                  {member.name}
                </h4>
                <p className="text-xs text-gray-400 font-mono tracking-wide">
                  {member.position}
                </p>
              </div>

              {/* Holographic glowing lines in card on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 border border-brand-cyan/20 rounded-[24px] pointer-events-none transition-opacity duration-700 shadow-[inset_0_0_15px_rgba(0,229,255,0.1)]" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
