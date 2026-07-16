import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BEHIND_SCENES } from '../data';
import { BehindSceneItem } from '../types';
import { Monitor, Video, ShieldAlert, Disc, Compass, Layers, Tv } from 'lucide-react';

export default function BehindTheScenes() {
  const [selectedBts, setSelectedBts] = useState<BehindSceneItem>(BEHIND_SCENES[0]);

  const renderCategoryIcon = (category: string) => {
    switch (category) {
      case 'camera':
        return <Video className="w-5 h-5" />;
      case 'editing':
        return <Monitor className="w-5 h-5" />;
      case 'drone':
        return <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '15s' }} />;
      case 'studio':
        return <Tv className="w-5 h-5" />;
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <section id="bts" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] bg-brand-cyan/5 blur-[140px] rounded-full animate-pulse-glow" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35rem] h-[35rem] bg-brand-blue/5 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-brand-cyan uppercase tracking-[0.3em] font-semibold"
          >
            Behind the Lens
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white">Create Magic</span>
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-xl font-light">
            Take a peak inside our technological sanctuary. We pair elite hardware with creative genius to forge unparalleled visual benchmarks.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full mt-2" />
        </div>

        {/* Dynamic Split Visualizer layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Interactive list triggers */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {BEHIND_SCENES.map((item) => {
              const isActive = selectedBts.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedBts(item)}
                  className={`p-6 rounded-[20px] text-left border transition-all duration-300 flex items-start gap-4 ${
                    isActive
                      ? 'bg-brand-cyan/10 border-brand-cyan/30 text-white shadow-[0_0_20px_rgba(0,229,255,0.1)]'
                      : 'bg-[#030712]/45 hover:bg-[#030712]/75 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                  }`}
                >
                  <div className={`p-3 rounded-xl border shrink-0 transition-colors ${
                    isActive 
                      ? 'bg-brand-cyan/20 border-brand-cyan/30 text-brand-cyan shadow-md' 
                      : 'bg-white/5 border-white/10 text-gray-400'
                  }`}>
                    {renderCategoryIcon(item.category)}
                  </div>
                  <div className="space-y-1.5 text-left">
                    <span className="font-mono text-[8px] tracking-widest uppercase font-bold text-brand-cyan">
                      {item.category} setup
                    </span>
                    <h3 className="font-display text-base font-bold tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Immersive Expanded Visualizer Preview Card */}
          <div className="lg:col-span-7 flex">
            <motion.div
              layout
              key={selectedBts.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full rounded-[24px] overflow-hidden glass-card border border-white/10 flex flex-col justify-between shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)]"
            >
              {/* Media Container */}
              <div className="relative aspect-[16/10] overflow-hidden group">
                <img
                  src={selectedBts.imageUrl}
                  alt={selectedBts.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                
                {/* HUD Camera overlay line details */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent flex flex-col justify-between p-6">
                  <div className="flex justify-between items-start font-mono text-[9px]">
                    <span className="px-2 py-0.5 rounded bg-brand-dark/80 border border-brand-cyan/20 text-brand-cyan uppercase tracking-widest font-bold">
                      STREAM SOURCE // CAM_01
                    </span>
                    <div className="flex items-center gap-2">
                      <Disc className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                      <span className="text-gray-300">LIVE FEED</span>
                    </div>
                  </div>

                  <span className="self-start px-2 py-0.5 rounded bg-brand-dark/80 border border-white/5 text-[9px] text-gray-400 font-mono tracking-widest uppercase">
                    UNIT-ID // {selectedBts.id}
                  </span>
                </div>
              </div>

              {/* Text Description Block */}
              <div className="p-8 text-left space-y-4">
                <span className="font-mono text-[9px] tracking-widest text-brand-cyan uppercase font-bold flex items-center gap-2">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  STRICT PROPRIETARY STANDARDS Apply
                </span>

                <h3 className="font-display text-2xl font-bold text-white tracking-wide">
                  {selectedBts.title}
                </h3>

                <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light">
                  {selectedBts.description}
                </p>

                <div className="pt-4 border-t border-white/5 grid grid-cols-3 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-gray-500 block uppercase text-[8px] tracking-widest">FPS Rate</span>
                    <span className="text-white font-bold">240 fps UHD</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block uppercase text-[8px] tracking-widest">VFX Render</span>
                    <span className="text-white font-bold">Node-Array</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block uppercase text-[8px] tracking-widest">Calibration</span>
                    <span className="text-white font-bold">Active 10-bit</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
