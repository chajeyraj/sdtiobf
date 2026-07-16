import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  Sparkles, 
  Gift, 
  Camera, 
  Video, 
  BookOpen, 
  Award, 
  Sliders, 
  Tag, 
  Percent, 
  Compass, 
  Paintbrush, 
  Printer, 
  UserPlus, 
  Tv, 
  Heart, 
  Monitor, 
  HelpCircle,
  Clock,
  ArrowRight,
  Info
} from 'lucide-react';

// Interfaces for our packages
interface PackageItem {
  name: string;
  price: string;
  subtitle?: string;
  badge?: string;
  popular?: boolean;
  features: string[];
  shoots: string[];
  note?: string;
}

export default function Offers() {
  const [activeTab, setActiveTab] = useState<'wedding' | 'birthday' | 'calculator' | 'artistic'>('wedding');

  // --- WEDDING PACKAGES DATA ---
  const weddingPackages: PackageItem[] = [
    {
      name: 'Basic Package',
      price: '150,000/=',
      subtitle: 'Essential Wedding Coverage',
      features: [
        '12×30 Premium Album',
        '12×18 Photo Frame - 3 Pcs',
        'Highlight Video (Full HD)',
        'One Pendrive Free (Digital delivery)'
      ],
      shoots: [
        'Save the Date Shoot',
        'Wedding Day Shoot',
        'Outdoor Shoot'
      ],
      note: 'Best for intimate family celebrations.'
    },
    {
      name: 'Silver Package',
      price: '200,000/=',
      subtitle: 'Complete Standard Union',
      features: [
        '12×30 Premium Album',
        '16×24 Large Photo Frame',
        '12×18 Photo Frame - 2 Pcs',
        'Full Video + Cinematic Highlight Video',
        'Save the Date Video',
        'One Pendrive Free'
      ],
      shoots: [
        'Save the Date Shoot',
        'Wedding Day Shoot',
        'Outdoor Shoot'
      ],
      note: 'Our most streamlined classic coverage.'
    },
    {
      name: 'Premium Package',
      price: '250,000/=',
      subtitle: 'Royal South Indian Experience',
      badge: 'Highly Popular',
      popular: true,
      features: [
        '12×30 Premium Deluxe Album',
        '16×24 Large Photo Frame',
        '12×18 Photo Frame - 2 Pcs',
        'Full Video + Highlight Cinematic Video',
        'Save the Date Video',
        'One Pendrive Free (Deluxe edition)'
      ],
      shoots: [
        'Save the Date Shoot',
        'Wedding Day Shoot',
        'Mehndi Shoot',
        'Outdoor Shoot'
      ],
      note: 'Includes Mehndi celebration coverage.'
    },
    {
      name: 'Gold Package',
      price: '300,000/=',
      subtitle: 'The Ultimate Legacy Collector',
      badge: 'Luxurious Edition',
      features: [
        '12×30 Deluxe Album - 2 Albums',
        '16×24 Large Photo Frame',
        '12×18 Photo Frame - 2 Pcs',
        'Full Video + Highlight Cinematic Video',
        'Save the Date Video',
        'Outdoor Special Cinematic Video',
        'One Pendrive Free (Ultimate Boxed Edition)'
      ],
      shoots: [
        'Save the Date Shoot',
        'Wedding Day Shoot',
        'Mehndi Shoot',
        'Outdoor Shoot'
      ],
      note: 'Dual main wedding albums & premium video productions.'
    }
  ];

  // --- BIRTHDAY & GRADUATION DATA ---
  const birthdayTiers = [
    { sheets: '20 Sheets (40 pages)', size: '08"x16"', price: '40,000/=', extra: '3,000/=' },
    { sheets: '20 Sheets (40 pages)', size: '08"x24"', price: '60,000/=', extra: '3,000/=' },
    { sheets: '25 Sheets (50 pages)', size: '10"x20"', price: '80,000/=', extra: '3,000/=', outdoor: true },
    { sheets: '30 Sheets (60 pages)', size: '12"x24"', price: '100,000/=', extra: '3,000/=', outdoor: true },
    { sheets: '30 Sheets (60 pages)', size: '12"x28"', price: '130,000/=', extra: '3,000/=', outdoor: true },
  ];

  const graduationPackages = [
    {
      name: 'Silver',
      price: '4,500/=',
      duration: '1 Hour Shoot',
      features: ['20 Retouched High-Res Images', 'Unlimited Soft Copies via Cloud Link', 'Perfect for individuals']
    },
    {
      name: 'Gold',
      price: '6,500/=',
      duration: '1 Hour Shoot',
      badge: 'Best Value',
      features: ['25 Retouched High-Res Images', 'Unlimited Soft Copies via Cloud Link', '12×15 Premium Photo Frame Included']
    },
    {
      name: 'Platinum',
      price: '9,500/=',
      duration: '2 Hours Shoot',
      features: ['35 Retouched High-Res Images', 'Unlimited Soft Copies via Cloud Link', '12×18 Deluxe Photo Frame Included', 'Dual outfit change allowed']
    }
  ];

  // --- FRAME PRICE CALCULATOR STATE & DATA ---
  const [frameSize, setFrameSize] = useState('12X18');
  const [frameType, setFrameType] = useState<'duro' | 'glass' | 'laser' | 'illustration'>('duro');

  const frameSizes = [
    { size: '6X4', duro: 1000, glass: 1300, laser: 1000, illustration: null },
    { size: '7X5', duro: null, glass: null, laser: 1300, illustration: null },
    { size: '8X6', duro: 1200, glass: 1500, laser: 1800, illustration: null },
    { size: '6X8', duro: 1200, glass: 1500, laser: null, illustration: null },
    { size: '6X9', duro: 1400, glass: 1800, laser: null, illustration: null },
    { size: '10X8', duro: 1700, glass: 1900, laser: null, illustration: null },
    { size: '12X8', duro: 2000, glass: 2400, laser: 3000, illustration: 3200 }, // 8x12
    { size: '12X10', duro: 2600, glass: 2900, laser: 3500, illustration: 3400 }, // 10x12
    { size: '12X12', duro: 2800, glass: 3300, laser: null, illustration: null },
    { size: '10X15', duro: 2700, glass: 2900, laser: null, illustration: 3600 },
    { size: '12X15', duro: 2900, glass: 3400, laser: 4000, illustration: 4000 },
    { size: '12X18', duro: 3000, glass: 3500, laser: 4500, illustration: 4500 },
    { size: '12X24', duro: 4000, glass: 4500, laser: null, illustration: null },
    { size: '20X16', duro: 5000, glass: 5500, laser: null, illustration: null },
    { size: '16X24', duro: 6300, glass: 6800, laser: null, illustration: 5000 },
    { size: '18X24', duro: 7200, glass: 7800, laser: null, illustration: 5300 },
    { size: '20X24', duro: 10000, glass: 11000, laser: null, illustration: null },
    { size: '20X30', duro: 12000, glass: 13000, laser: null, illustration: 10000 },
    { size: '24X36', duro: 13000, glass: 15000, laser: null, illustration: 12000 },
    { size: '24X48', duro: 14000, glass: 17000, laser: null, illustration: null },
    { size: 'A4', duro: null, glass: null, laser: null, illustration: 3000 }
  ];

  const getCalculatedPrice = () => {
    const selected = frameSizes.find(f => f.size === frameSize);
    if (!selected) return 'N/A';
    
    let price: number | null = null;
    if (frameType === 'duro') price = selected.duro;
    else if (frameType === 'glass') price = selected.glass;
    else if (frameType === 'laser') price = selected.laser;
    else if (frameType === 'illustration') price = selected.illustration;

    if (price === null) return 'N/A';
    return `${price.toLocaleString()}/=`;
  };

  // --- ARTISTIC SERVICES DATA ---
  const [paintSize, setPaintSize] = useState('12X18');
  const [paintPeople, setPaintPeople] = useState(1);
  const [paintGlassFrame, setPaintGlassFrame] = useState(true);

  const paintingSizes = [
    { size: '04X06', basePrice: 2500 },
    { size: '06X08', basePrice: 3000 },
    { size: '08X12', basePrice: 3500 },
    { size: '10X12', basePrice: 4000 },
    { size: '10X15', basePrice: 4500 },
    { size: '12X18', basePrice: 5000 },
    { size: '16X24', basePrice: 6000 },
    { size: '24X30', basePrice: 7500 },
    { size: '24X36', basePrice: 10000 },
    { size: '24X48', basePrice: 12000 }
  ];

  const getPaintingPrice = () => {
    const selected = paintingSizes.find(p => p.size === paintSize);
    if (!selected) return 0;
    
    let total = selected.basePrice;
    // Extra person is +1000/= per person beyond 1
    if (paintPeople > 1) {
      total += (paintPeople - 1) * 1000;
    }
    // Glass frame is +1000/=
    if (paintGlassFrame) {
      total += 1000;
    }
    return total;
  };

  return (
    <section id="offers" className="relative py-28 bg-[#030612] overflow-hidden border-t border-white/5">
      
      {/* Background neon ambient lights */}
      <div className="absolute top-[10%] right-[-15%] w-[45rem] h-[45rem] bg-brand-cyan/5 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[15%] left-[-15%] w-[45rem] h-[45rem] bg-brand-blue/5 blur-[200px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-brand-cyan uppercase tracking-[0.30em] font-semibold flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
            Pricing & Packages
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            Exclusive <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white">Studio Offers</span>
          </motion.h2>
          
          <p className="text-gray-400 text-sm max-w-xl font-light">
            Transparent pricing grids, high-value custom bundles, and bespoke craft printing parameters engineered to fit your milestone preservation.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full mt-2 animate-pulse-glow" />
        </div>

        {/* Promotional Banner Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative mb-16 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-brand-cyan/10 via-brand-blue/5 to-transparent border border-brand-cyan/30 shadow-[0_0_50px_rgba(0,229,255,0.05)] overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Decorative glowing backdrops */}
          <div className="absolute -right-24 -top-24 w-48 h-48 bg-brand-cyan/10 blur-3xl rounded-full pointer-events-none" />
          
          <div className="space-y-3 text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/20">
              <Percent className="w-3 h-3" /> Special Engagement Promo
            </span>
            <h3 className="font-display text-xl md:text-2xl font-bold text-white tracking-wide">
              Engagement Booking Now Open (2025 / 2026)
            </h3>
            <p className="text-gray-300 text-sm max-w-2xl font-light leading-relaxed">
              For the <strong className="text-brand-cyan">First 10 Customers</strong>, a premium <strong className="text-brand-cyan">25% Discount</strong> awaits! Additionally, enjoy a free birthday shoot frame and a luxury custom wedding storybook with your wedding coverage.
            </p>
          </div>
          
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="shrink-0 flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-cyan text-brand-dark font-bold text-xs uppercase tracking-wider hover:bg-white hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all duration-300"
          >
            Claim 25% Discount <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {[
            { id: 'wedding', label: 'Wedding Packages', icon: Heart },
            { id: 'birthday', label: 'Birthday & Graduation', icon: Gift },
            { id: 'calculator', label: 'Frame Price Calculator', icon: Printer },
            { id: 'artistic', label: 'Artistic Services', icon: Paintbrush }
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                  isSelected
                    ? 'bg-brand-cyan text-brand-dark border-brand-cyan shadow-[0_0_20px_rgba(0,229,255,0.25)]'
                    : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10'
                }`}
              >
                <TabIcon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Contents */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="min-h-[400px]"
          >
            
            {/* 1. WEDDING PACKAGES */}
            {activeTab === 'wedding' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                {weddingPackages.map((pkg, idx) => (
                  <div
                    key={idx}
                    className={`glass-card p-6 border flex flex-col justify-between relative group ${
                      pkg.popular 
                        ? 'border-brand-cyan/40 bg-brand-cyan/5 shadow-[0_0_35px_rgba(0,229,255,0.1)]' 
                        : 'border-white/5 hover:border-white/20'
                    } rounded-3xl transition-all duration-500`}
                  >
                    {pkg.badge && (
                      <span className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase bg-brand-cyan text-brand-dark shadow-md">
                        {pkg.badge}
                      </span>
                    )}

                    <div className="space-y-6">
                      <div className="space-y-1 text-left">
                        <h4 className="font-display text-xs text-gray-400 uppercase tracking-widest">{pkg.subtitle}</h4>
                        <h3 className="font-display text-xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                          {pkg.name}
                        </h3>
                        <div className="pt-2 flex items-baseline">
                          <span className="font-display text-2xl md:text-3xl font-extrabold text-brand-cyan font-mono">
                            LKR {pkg.price}
                          </span>
                        </div>
                      </div>

                      <hr className="border-white/10" />

                      <div className="space-y-4 text-left">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block font-semibold">Included Shoots:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {pkg.shoots.map((shoot, sIdx) => (
                            <span key={sIdx} className="px-2 py-1 rounded-lg text-[9px] font-medium bg-white/5 text-gray-300 border border-white/5">
                              {shoot}
                            </span>
                          ))}
                        </div>
                      </div>

                      <hr className="border-white/10" />

                      {/* Deliverables Checklist */}
                      <div className="space-y-3 text-left">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block font-semibold">Physical & Digital Assets:</span>
                        <ul className="space-y-2.5">
                          {pkg.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2 text-xs text-gray-300 font-light leading-snug">
                              <Check className="w-3.5 h-3.5 text-brand-cyan shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 space-y-4">
                      {pkg.note && (
                        <p className="text-[10px] text-gray-500 italic text-left">{pkg.note}</p>
                      )}
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`w-full block py-3 rounded-xl text-center text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                          pkg.popular
                            ? 'bg-brand-cyan text-brand-dark hover:bg-white shadow-[0_0_15px_rgba(0,229,255,0.3)]'
                            : 'bg-white/5 hover:bg-white/10 text-white border border-white/5'
                        }`}
                      >
                        Book {pkg.name.split(' ')[0]}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 2. BIRTHDAY & GRADUATION */}
            {activeTab === 'birthday' && (
              <div className="space-y-12">
                
                {/* 21st Birthday & General Birthday Albums */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* General Birthday Album Sheets */}
                  <div className="lg:col-span-7 glass-card p-6 md:p-8 border border-white/5 rounded-3xl text-left space-y-6">
                    <div className="space-y-1">
                      <div className="inline-flex p-2 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 mb-2">
                        <Gift className="w-5 h-5 text-brand-cyan" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white tracking-wide">
                        Birthday Photo Album Bundles
                      </h3>
                      <p className="text-gray-400 text-xs md:text-sm font-light">
                        Select from premium album layouts coupled with professional portrait shoots. Extra sheets can be added dynamically.
                      </p>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-white/10 text-gray-400 font-mono text-[10px] uppercase tracking-wider">
                            <th className="py-3 px-2">Size Dimensions</th>
                            <th className="py-3 px-2">Sheets / Pages</th>
                            <th className="py-3 px-2">Included Shoots</th>
                            <th className="py-3 px-2">Extra Sheet</th>
                            <th className="py-3 px-2 text-right">Bundle Price</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 font-light text-gray-300">
                          {birthdayTiers.map((tier, idx) => (
                            <tr key={idx} className="hover:bg-white/5 transition-colors">
                              <td className="py-3.5 px-2 font-mono font-medium text-brand-cyan">{tier.size}</td>
                              <td className="py-3.5 px-2">{tier.sheets}</td>
                              <td className="py-3.5 px-2">
                                {tier.outdoor ? (
                                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/20">
                                    Studio + Outdoor Shoot
                                  </span>
                                ) : (
                                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-white/5 text-gray-400">
                                    Studio Shoot
                                  </span>
                                )}
                              </td>
                              <td className="py-3.5 px-2 font-mono text-gray-400">+{tier.extra}</td>
                              <td className="py-3.5 px-2 text-right font-bold text-white font-mono">{tier.price}</td>
                            </tr>
                          ))}
                          <tr className="hover:bg-white/5 transition-colors">
                            <td className="py-3.5 px-2 font-mono font-medium text-brand-cyan">Full HD Video</td>
                            <td className="py-3.5 px-2">Full Video Shoot</td>
                            <td className="py-3.5 px-2">
                              <span className="px-1.5 py-0.5 rounded text-[10px] bg-brand-blue/15 text-brand-blue border border-brand-blue/20">
                                High Definition Coverage
                              </span>
                            </td>
                            <td className="py-3.5 px-2 font-mono text-gray-400">Incl. USB Pen Drive, DVD</td>
                            <td className="py-3.5 px-2 text-right font-bold text-white font-mono">30,000/=</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* 21st Birthday Shoot Promos */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="glass-card p-6 border border-white/5 rounded-3xl text-left relative overflow-hidden bg-gradient-to-br from-brand-blue/10 via-transparent to-transparent">
                      <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-brand-blue/10 blur-2xl rounded-full pointer-events-none" />
                      
                      <div className="space-y-4">
                        <span className="px-2.5 py-1 rounded-lg text-[9px] font-bold tracking-widest uppercase bg-brand-blue/15 text-brand-blue border border-brand-blue/20 inline-block">
                          Age 21 Celebration Special
                        </span>
                        <h4 className="font-display text-xl font-bold text-white">21st Birthday Photoshoot & Album</h4>
                        <p className="text-gray-400 text-xs font-light leading-relaxed">
                          Tailor-made editorial birthday experiences valid until <strong className="text-white font-mono">30 Dec 2026</strong>. Capturing youth in high-fidelity frames.
                        </p>
                        
                        <div className="space-y-3 pt-2">
                          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-blue/30 transition-all flex items-center justify-between">
                            <div className="text-left">
                              <p className="text-xs font-bold text-white">Softcopy Package</p>
                              <p className="text-[10px] text-gray-400">1 Day Shoot + Outdoor Shoot + Soft Copies</p>
                            </div>
                            <span className="font-mono text-xs font-bold text-brand-blue">15,000/=</span>
                          </div>

                          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-cyan/30 transition-all flex items-center justify-between">
                            <div className="text-left">
                              <p className="text-xs font-bold text-white">Premium Album Package</p>
                              <p className="text-[10px] text-gray-400">1 Day Shoot + 12×18 Size Album + Outdoor Shoot</p>
                            </div>
                            <span className="font-mono text-xs font-bold text-brand-cyan">40,000/=</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="glass-card p-5 border border-white/5 rounded-2xl text-left flex items-start gap-3 bg-white/5">
                      <Info className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                      <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                        Note: For all Birthday bookings, outdoor sessions can be conducted at locations of your choice within Kaluwanchikudy and neighboring areas. Contact us for custom location parameters.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Graduation Shoot Packages */}
                <div className="space-y-6 text-left">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <h4 className="font-display text-xs text-brand-cyan uppercase tracking-widest">Memorable Degrees</h4>
                      <h3 className="font-display text-2xl font-bold text-white mt-1">Graduation Photo Sessions</h3>
                      <p className="text-gray-400 text-xs md:text-sm font-light">
                        Commemorate your hard-earned academic success with high-definition retouched portraits, suitable for framing.
                      </p>
                    </div>
                    <span className="text-[11px] font-mono text-gray-500 uppercase tracking-wider">
                      *Supports all Sri Lankan Universities & Colleges
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {graduationPackages.map((pkg, idx) => (
                      <div
                        key={idx}
                        className="glass-card p-6 border border-white/5 hover:border-brand-cyan/30 rounded-3xl flex flex-col justify-between group transition-all duration-300"
                      >
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-display text-xs text-gray-400 font-mono">GRADUATION BUNDLE</h4>
                              <h3 className="font-display text-lg font-bold text-white group-hover:text-brand-cyan transition-colors">{pkg.name}</h3>
                            </div>
                            {pkg.badge && (
                              <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-brand-cyan text-brand-dark">
                                {pkg.badge}
                              </span>
                            )}
                          </div>
                          
                          <div className="py-1">
                            <span className="font-display text-2xl font-bold font-mono text-brand-cyan">LKR {pkg.price}</span>
                            <span className="text-xs text-gray-500 font-mono block mt-0.5">{pkg.duration}</span>
                          </div>

                          <hr className="border-white/10" />

                          <ul className="space-y-2 text-xs font-light text-gray-300">
                            {pkg.features.map((feat, fIdx) => (
                              <li key={fIdx} className="flex items-start gap-2">
                                <Check className="w-3 h-3 text-brand-cyan mt-0.5 shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <a
                          href="#contact"
                          onClick={(e) => {
                            e.preventDefault();
                            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="mt-6 w-full block py-2.5 rounded-xl text-center text-[11px] font-bold uppercase tracking-wider bg-white/5 hover:bg-brand-cyan hover:text-brand-dark transition-all duration-300"
                        >
                          Select {pkg.name}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* 3. FRAME PRICE CALCULATOR */}
            {activeTab === 'calculator' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Left Side: Parameters Form */}
                <div className="lg:col-span-7 glass-card p-6 md:p-8 border border-white/5 rounded-3xl text-left flex flex-col justify-between">
                  <div className="space-y-6">
                    <div>
                      <div className="inline-flex p-2 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 mb-2">
                        <Printer className="w-5 h-5 text-brand-cyan" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white tracking-wide">
                        Photo Frame Price Estimator
                      </h3>
                      <p className="text-gray-400 text-xs md:text-sm font-light">
                        Studio Bright Focus provides state-of-the-art customized framing, laser engraving, and illustration prints. Configure your size and frame backing below.
                      </p>
                    </div>

                    {/* Frame Backing Type Selection */}
                    <div className="space-y-3">
                      <label className="text-[11px] uppercase tracking-wider font-mono text-gray-400 font-bold block">
                        Select Framing Technology:
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                          { id: 'duro', label: 'Duro Frame', desc: 'Sleek synthetic backing' },
                          { id: 'glass', label: 'Glass Frame', desc: 'Premium reflective face' },
                          { id: 'laser', label: 'Laser Wooden', desc: 'Engraved wooden face' },
                          { id: 'illustration', label: 'Illustration Frame', desc: 'Bespoke hand-drawn vector' }
                        ].map((t) => (
                          <button
                            key={t.id}
                            onClick={() => {
                              setFrameType(t.id as any);
                              // Ensure selected size is valid for this type
                              const matched = frameSizes.find(f => f.size === frameSize);
                              if (matched && (matched as any)[t.id] === null) {
                                // Default back to a valid one
                                const validSize = frameSizes.find(f => (f as any)[t.id] !== null);
                                if (validSize) setFrameSize(validSize.size);
                              }
                            }}
                            className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all duration-300 ${
                              frameType === t.id
                                ? 'bg-brand-cyan/15 border-brand-cyan text-white shadow-[0_0_15px_rgba(0,229,255,0.15)]'
                                : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                            }`}
                          >
                            <span className="text-xs font-bold uppercase">{t.label}</span>
                            <span className="text-[9px] text-gray-500 font-light mt-1 block">{t.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Frame Dimensions Selection */}
                    <div className="space-y-3">
                      <label className="text-[11px] uppercase tracking-wider font-mono text-gray-400 font-bold block">
                        Select Frame Dimensions (Inches / Standard):
                      </label>
                      <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-2 border border-white/5 rounded-2xl bg-brand-dark/50 custom-scrollbar">
                        {frameSizes.map((item) => {
                          const isAvailable = (item as any)[frameType] !== null;
                          const isSelected = item.size === frameSize;
                          return (
                            <button
                              key={item.size}
                              disabled={!isAvailable}
                              onClick={() => setFrameSize(item.size)}
                              className={`px-3.5 py-2 rounded-xl font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                                isSelected
                                  ? 'bg-brand-cyan text-brand-dark font-bold shadow-[0_0_10px_rgba(0,229,255,0.2)]'
                                  : isAvailable
                                  ? 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white'
                                  : 'opacity-20 cursor-not-allowed bg-transparent text-gray-700 border border-dashed border-white/5'
                              }`}
                            >
                              {item.size}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-3">
                    <Info className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                    <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                      *Prices shown are inclusive of printing and full frame backing assembly. Framing orders can be picked up from our flagship Kaluwanchikudy studio, or delivered via trusted courier services.
                    </p>
                  </div>
                </div>

                {/* Right Side: Virtual Product Mockup Card */}
                <div className="lg:col-span-5 glass-card p-8 border border-white/5 rounded-3xl flex flex-col justify-between text-center relative overflow-hidden bg-gradient-to-b from-brand-cyan/5 to-transparent">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/5 blur-3xl rounded-full" />
                  
                  {/* Visual Mockup Frame box */}
                  <div className="aspect-[4/3] w-full rounded-2xl bg-brand-dark/80 border border-white/10 flex flex-col items-center justify-center p-6 relative group shadow-inner">
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    
                    {/* Simulated Frame */}
                    <motion.div 
                      layout
                      className={`relative border-8 transition-all duration-500 shadow-2xl ${
                        frameType === 'duro' 
                          ? 'border-gray-800 bg-zinc-900 w-36 h-48' 
                          : frameType === 'glass' 
                          ? 'border-neutral-700 bg-neutral-900 shadow-[0_0_20px_rgba(255,255,255,0.1)] w-36 h-48'
                          : frameType === 'laser'
                          ? 'border-[#a16207] bg-yellow-950 w-32 h-44'
                          : 'border-zinc-800 bg-[#0c0f1d] w-40 h-40' // Illustration
                      } rounded flex items-center justify-center`}
                    >
                      {/* Inner mockup glass sheen */}
                      {frameType === 'glass' && (
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none transform -skew-x-12" />
                      )}

                      {frameType === 'laser' ? (
                        <div className="text-center p-2">
                          <Compass className="w-6 h-6 text-[#ca8a04] mx-auto opacity-70 animate-spin" style={{ animationDuration: '8s' }} />
                          <span className="text-[8px] uppercase tracking-widest text-amber-500 font-mono block mt-2">Wood Engraved</span>
                        </div>
                      ) : frameType === 'illustration' ? (
                        <div className="text-center p-2">
                          <Sliders className="w-6 h-6 text-brand-cyan mx-auto opacity-70" />
                          <span className="text-[8px] uppercase tracking-widest text-brand-cyan font-mono block mt-2">Vector Art</span>
                        </div>
                      ) : (
                        <Camera className="w-8 h-8 text-white/20 mx-auto" />
                      )}
                    </motion.div>

                    <div className="mt-4 relative z-10">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">Selected backplane:</span>
                      <p className="text-xs font-semibold text-white mt-1 capitalize font-display">
                        {frameType === 'laser' ? 'Laser Engraved Wood' : `${frameType} Frame Backing`}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 mt-8">
                    <span className="text-xs uppercase font-mono tracking-widest text-gray-400">Estimated Price:</span>
                    <h2 className="font-display text-4xl md:text-5xl font-extrabold text-brand-cyan font-mono">
                      LKR {getCalculatedPrice()}
                    </h2>
                    
                    <p className="text-xs text-gray-400 font-light leading-relaxed">
                      Configured Size: <strong className="text-white font-mono">{frameSize} Inches</strong>. Ready in 2-3 business days.
                    </p>

                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full block py-3.5 rounded-2xl bg-brand-cyan text-brand-dark font-bold text-xs uppercase tracking-wider hover:bg-white hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all duration-300"
                    >
                      Book Frame Order
                    </a>
                  </div>
                </div>

              </div>
            )}

            {/* 4. ARTISTIC SERVICES */}
            {activeTab === 'artistic' && (
              <div className="space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Digital Oil Paintings Configurator */}
                  <div className="lg:col-span-7 glass-card p-6 md:p-8 border border-white/5 rounded-3xl text-left space-y-6">
                    <div className="space-y-1">
                      <div className="inline-flex p-2 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 mb-2">
                        <Paintbrush className="w-5 h-5 text-brand-cyan" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white tracking-wide">
                        Digital Oil Paintings Price Matrix
                      </h3>
                      <p className="text-gray-400 text-xs md:text-sm font-light">
                        Turn ordinary digital snapshots into physical, museum-grade textured oil canvas portraits, masterfully generated and framed.
                      </p>
                    </div>

                    {/* Paint Sizes Select */}
                    <div className="space-y-3">
                      <label className="text-[11px] uppercase tracking-wider font-mono text-gray-400 font-bold block">
                        Choose Painting Base Dimension:
                      </label>
                      <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto p-1.5 border border-white/5 rounded-2xl bg-brand-dark/50 custom-scrollbar">
                        {paintingSizes.map((p) => (
                          <button
                            key={p.size}
                            onClick={() => setPaintSize(p.size)}
                            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                              paintSize === p.size
                                ? 'bg-brand-cyan text-brand-dark font-bold shadow-[0_0_10px_rgba(0,229,255,0.25)]'
                                : 'bg-white/5 hover:bg-white/10 text-gray-300'
                            }`}
                          >
                            {p.size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Additional Options */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* People Count Slider */}
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-gray-400 font-bold block">
                          Number of Persons (+1,000/= per additional):
                        </label>
                        <div className="flex items-center gap-4">
                          <input 
                            type="range" 
                            min="1" 
                            max="6" 
                            value={paintPeople}
                            onChange={(e) => setPaintPeople(parseInt(e.target.value))}
                            className="w-full accent-brand-cyan h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                          />
                          <span className="font-mono text-sm font-bold text-brand-cyan bg-brand-cyan/15 px-3 py-1.5 rounded-xl border border-brand-cyan/25 shrink-0">
                            {paintPeople} Person{paintPeople > 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>

                      {/* Glass Frame Toggle */}
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
                        <div className="text-left">
                          <label className="text-[10px] uppercase font-mono tracking-wider text-gray-400 font-bold block">
                            Include Glass Frame?
                          </label>
                          <p className="text-[9px] text-gray-500 font-light mt-0.5">Adds professional protective glass (+1,000/=)</p>
                        </div>
                        <button
                          onClick={() => setPaintGlassFrame(!paintGlassFrame)}
                          className={`w-12 h-6 rounded-full p-1 transition-all duration-300 ${
                            paintGlassFrame ? 'bg-brand-cyan' : 'bg-white/10'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-brand-dark transition-all duration-300 ${
                            paintGlassFrame ? 'translate-x-6' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>

                    </div>
                  </div>

                  {/* Pricing Result Panel */}
                  <div className="lg:col-span-5 glass-card p-8 border border-white/5 rounded-3xl flex flex-col justify-between text-center bg-gradient-to-b from-brand-blue/5 to-transparent relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-32 h-32 bg-brand-blue/5 blur-3xl rounded-full" />

                    <div className="space-y-6">
                      <div className="aspect-[4/3] rounded-2xl bg-brand-dark/80 border border-white/5 relative overflow-hidden flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/10 to-transparent" />
                        <div className="text-center p-4">
                          <Paintbrush className="w-10 h-10 text-brand-cyan mx-auto opacity-70 animate-pulse" />
                          <p className="text-xs text-white/50 font-light mt-3 max-w-[200px] mx-auto">
                            Custom brush-stroke oil layout rendered on rich canvas.
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs uppercase font-mono tracking-widest text-gray-400 block">Total Painting Price:</span>
                        <h2 className="font-display text-4xl font-extrabold text-brand-cyan font-mono">
                          LKR {getPaintingPrice().toLocaleString()}/=
                        </h2>
                        <p className="text-xs text-gray-400 font-light mt-1">
                          Size: <strong className="text-white font-mono">{paintSize}</strong> | Persons: <strong className="text-white font-mono">{paintPeople}</strong> | Frame: <strong className="text-white font-display">{paintGlassFrame ? 'Glass' : 'Canvas Only'}</strong>
                        </p>
                      </div>
                    </div>

                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="mt-6 w-full block py-3 rounded-2xl bg-brand-cyan text-brand-dark font-bold text-xs uppercase tracking-wider hover:bg-white hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all duration-300"
                    >
                      Book Canvas Painting
                    </a>
                  </div>
                </div>

                {/* Additional services (Shop Shoot, Drone, etc) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  
                  {/* Shop Promotion */}
                  <div className="glass-card p-6 md:p-8 border border-white/5 rounded-3xl relative overflow-hidden bg-gradient-to-r from-brand-cyan/5 to-transparent flex flex-col md:flex-row items-start md:items-center gap-6 justify-between group">
                    <div className="space-y-2">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold tracking-wider bg-brand-cyan/15 text-brand-cyan uppercase">
                        Commercial Division
                      </span>
                      <h4 className="font-display text-lg font-bold text-white group-hover:text-brand-cyan transition-colors">
                        Shop & Restaurant Shoots
                      </h4>
                      <p className="text-xs text-gray-400 font-light max-w-lg">
                        Stunning promotional photography and videography for boutique, textile showrooms, and culinary menus. Drive high footfall with state-of-the-art social media creatives.
                      </p>
                    </div>
                    <div className="text-left shrink-0">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Starts From</span>
                      <span className="font-display text-xl font-bold font-mono text-white">LKR 10,000/=</span>
                    </div>
                  </div>

                  {/* Drone Services */}
                  <div className="glass-card p-6 md:p-8 border border-white/5 rounded-3xl relative overflow-hidden bg-gradient-to-r from-brand-blue/5 to-transparent flex flex-col md:flex-row items-start md:items-center gap-6 justify-between group">
                    <div className="space-y-2">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold tracking-wider bg-brand-blue/15 text-brand-blue uppercase">
                        Aerial Division
                      </span>
                      <h4 className="font-display text-lg font-bold text-white group-hover:text-brand-blue transition-colors">
                        Drone Photography & Survey
                      </h4>
                      <p className="text-xs text-gray-400 font-light max-w-lg">
                        Breathtaking 4K sweeping reveals for event locations, agricultural surveying, housing catalogs, or specialized commercial rentals. Fully certified, precision flight paths.
                      </p>
                    </div>
                    <div className="text-left shrink-0">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block font-semibold">Inquiries</span>
                      <span className="font-display text-sm font-semibold text-brand-blue font-mono">Custom Quote</span>
                    </div>
                  </div>

                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
