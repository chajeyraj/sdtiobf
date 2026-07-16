import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { ShieldCheck, Target, Award, Heart, Camera, CheckSquare } from 'lucide-react';
import Logo from './Logo';

interface CounterProps {
  value: number;
  suffix?: string;
  label: string;
}

function Counter({ value, suffix = '', label }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000; // 2 seconds
      const incrementTime = Math.floor(duration / end);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        }
      }, Math.max(incrementTime, 10));

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="glass-card p-6 border border-white/5 text-center flex flex-col justify-center items-center shadow-lg relative group overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight flex items-center justify-center">
        {count}
        <span className="text-brand-cyan font-semibold ml-0.5">{suffix}</span>
      </span>
      <p className="text-[10px] sm:text-xs text-gray-400 font-mono tracking-widest uppercase mt-3 relative z-10">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Background radial blurs */}
      <div className="absolute top-[10%] right-[-10%] w-[35rem] h-[35rem] bg-brand-cyan/5 blur-[140px] rounded-full" />
      <div className="absolute bottom-[10%] left-[-10%] w-[35rem] h-[35rem] bg-brand-blue/5 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-brand-cyan uppercase tracking-[0.3em] font-semibold"
          >
            Studio Legacy
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            Architects of Light, <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white">Custodians of Legacy.</span>
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full mt-2" />
        </div>

        {/* Interactive Logo Emblem Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-16 p-8 rounded-3xl bg-[#01040a]/40 border border-white/5 relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          {/* Subtle gold grid overlay background */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(226,186,110,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <Logo size="xl" showText={true} className="transform group-hover:scale-[1.01] transition-transform duration-700" />
        </motion.div>

        {/* Story Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          {/* Studio Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-card p-8 md:p-10 flex flex-col justify-between border border-white/5 hover:border-brand-cyan/20 transition-all duration-500 shadow-xl"
          >
            <div className="space-y-6">
              <div className="inline-flex p-3 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan mb-2">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white tracking-wide">Our Story</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                Founded over a decade ago with a single mission—to revolutionize the way milestones are captured—STUDIO BRIGHT FOCUS has grown from a boutique photography room into a world-renowned visual powerhouse. We don’t just snap photos or record videos; we coordinate light, environment, and timing to capture raw human spirit.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Our approach blends classical compositional discipline with futuristic editing and drone arrays, ensuring that every frame we deliver acts as a bespoke masterpiece that endures across generations. From destination weddings on the cliffs of Amalfi to high-end couture branding, we build legacy catalogs.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-cyan" />
                <span className="font-mono text-[10px] text-gray-400 uppercase tracking-wider">Fully Insured Operatives</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-brand-cyan" />
                <span className="font-mono text-[10px] text-gray-400 uppercase tracking-wider">Award-Winning Standard</span>
              </div>
            </div>
          </motion.div>

          {/* Mission & Vision Side Grids */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 flex-1 border border-white/5 hover:border-brand-cyan/20 transition-all duration-500 flex gap-5 items-start"
            >
              <div className="p-3 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan mt-1 shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h4 className="font-display text-lg font-bold text-white tracking-wide">Our Mission</h4>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light">
                  To craft cinematic realities and fine-art albums with absolute aesthetic perfection, archiving authentic human interactions into visual heirlooms that look and feel legendary.
                </p>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 flex-1 border border-white/5 hover:border-brand-cyan/20 transition-all duration-500 flex gap-5 items-start"
            >
              <div className="p-3 rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-brand-blue mt-1 shrink-0">
                <Camera className="w-5 h-5 animate-pulse" />
              </div>
              <div className="space-y-2">
                <h4 className="font-display text-lg font-bold text-white tracking-wide">Our Vision</h4>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light">
                  To define the absolute frontier of futuristic creative photography and video production, integrating robotic motion, ultra-res rendering, and modern layouts into client-facing luxury.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Animated Statistical Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Counter value={10} suffix="+" label="Years Experience" />
          <Counter value={450} suffix="+" label="Happy Clients" />
          <Counter value={1250} suffix="+" label="Completed Projects" />
          <Counter value={28} suffix="+" label="International Awards" />
        </div>

      </div>
    </section>
  );
}
