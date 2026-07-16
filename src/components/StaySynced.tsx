import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Calendar, Compass, MapPin, Check, Sparkles, Send, Award, Ticket, ArrowRight, User } from 'lucide-react';

interface ExhibitionEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  type: string;
  imageAlt: string;
  description: string;
}

export default function StaySynced() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['exhibition-1']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedPassCode, setGeneratedPassCode] = useState('');

  const events: ExhibitionEvent[] = [
    {
      id: 'exhibition-1',
      title: 'Ethereal Monolith Exhibition',
      date: 'Oct 24 - 26, 2026',
      location: 'Colombo National Art Gallery',
      type: 'Photography Exhibition',
      imageAlt: 'Fine Art Prints',
      description: 'An exclusive display of high-contrast monochrome and golden hour fine-art prints capturing Sri Lanka’s untouched coastal horizons.'
    },
    {
      id: 'tour-1',
      title: 'Flagship Studio Tour & Darkroom Demo',
      date: 'Nov 14, 2026',
      location: 'Bright Focus Studio, Kaluwanchikudy',
      type: 'Private Studio Tour',
      imageAlt: 'Studio Tour',
      description: 'Tour our state-of-the-art camera workshop, lighting stages, and view a live demonstration of custom print chemical development.'
    },
    {
      id: 'masterclass-1',
      title: 'Cinema & Light Masterclass',
      date: 'Jan 08, 2027',
      location: 'Bespoke Production Deck',
      type: 'Interactive Workshop',
      imageAlt: 'Cinematography Masterclass',
      description: 'A close-circle practical session focusing on frame symmetry, drone flight aesthetics, and natural-light bridal tracking.'
    }
  ];

  const toggleEventSelection = (id: string) => {
    if (selectedEvents.includes(id)) {
      if (selectedEvents.length > 1) {
        setSelectedEvents(selectedEvents.filter(item => item !== id));
      }
    } else {
      setSelectedEvents([...selectedEvents, id]);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;

    setIsSubmitting(true);
    setTimeout(() => {
      // Generate a fancy vintage looking ticket pass code
      const randomId = Math.floor(1000 + Math.random() * 9000);
      setGeneratedPassCode(`BF-VIP-${randomId}`);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <section id="stay-synced" className="relative py-28 bg-[#020510] overflow-hidden border-t border-white/5">
      
      {/* Decorative neon visual lights */}
      <div className="absolute top-[20%] left-[-15%] w-[40rem] h-[40rem] bg-brand-cyan/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[40rem] h-[40rem] bg-brand-blue/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title/Header Block */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-brand-cyan uppercase tracking-[0.30em] font-semibold flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
            VIP CIRCLE INVITATION
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            Stay <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white font-extrabold">Synced</span>
          </motion.h2>
          
          <p className="text-gray-400 text-sm max-w-xl font-light">
            Register for invitations to high-end studio tours and photography exhibitions. Elevate your presence within Sri Lanka’s fine-art circle.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full mt-2 animate-pulse-glow" />
        </div>

        {/* Content Split: Left - Interactive events selection, Right - VIP Pass generator form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Side: Dynamic Event Selection Feed */}
          <div className="lg:col-span-7 space-y-6 text-left flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">
                Step 1: Select Your Preferred Invitations
              </span>
              
              <div className="space-y-4">
                {events.map((evt) => {
                  const isSelected = selectedEvents.includes(evt.id);
                  return (
                    <div
                      key={evt.id}
                      onClick={() => toggleEventSelection(evt.id)}
                      className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden group flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                        isSelected
                          ? 'bg-brand-cyan/10 border-brand-cyan/40 shadow-[0_0_20px_rgba(0,229,255,0.06)]'
                          : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div className="space-y-2 max-w-lg">
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                            isSelected ? 'bg-brand-cyan/20 text-brand-cyan' : 'bg-white/10 text-gray-400'
                          }`}>
                            {evt.type}
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono font-light flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {evt.date}
                          </span>
                        </div>

                        <h3 className={`font-display text-base font-bold transition-colors ${
                          isSelected ? 'text-brand-cyan' : 'text-white'
                        }`}>
                          {evt.title}
                        </h3>

                        <p className="text-gray-400 text-xs font-light leading-relaxed">
                          {evt.description}
                        </p>

                        <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-mono">
                          <MapPin className="w-3 h-3 text-brand-cyan/70 shrink-0" />
                          <span>{evt.location}</span>
                        </div>
                      </div>

                      {/* Selection indicator checkbox */}
                      <div className="shrink-0">
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isSelected 
                            ? 'bg-brand-cyan border-brand-cyan text-brand-dark scale-110 shadow-[0_0_10px_rgba(0,229,255,0.4)]' 
                            : 'border-white/10 text-transparent'
                        }`}>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-start gap-3 mt-6">
              <Compass className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5 animate-spin" style={{ animationDuration: '15s' }} />
              <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                *Passes are complimentary, personalized, and strictly non-transferable. Physical invitations for selected exhibitions will be shipped directly via courier for qualified registrations.
              </p>
            </div>
          </div>

          {/* Right Side: VIP Pass Form & Pass Showcase */}
          <div className="lg:col-span-5 flex">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="invite-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-8 md:p-10 border border-white/10 w-full flex flex-col justify-between hover:border-brand-cyan/20 transition-all duration-500 shadow-xl text-left"
                >
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">
                        Step 2: Authenticate Identity
                      </span>
                      <h3 className="font-display text-xl font-bold text-white mt-1.5 tracking-wide">Request VIP Entry Pass</h3>
                      <p className="text-xs text-gray-400 font-light mt-1">
                        Register your coordinates to queue for active invitations and studio tour bookings.
                      </p>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-5">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label htmlFor="sync-name" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold block">
                          Your Full Name
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600">
                            <User className="w-4 h-4" />
                          </span>
                          <input
                            id="sync-name"
                            type="text"
                            required
                            placeholder="Vance Sterling"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-11 pr-5 py-3.5 rounded-xl bg-[#030712]/50 border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-white text-sm outline-none transition-all duration-300 placeholder:text-gray-600 font-sans"
                          />
                        </div>
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label htmlFor="sync-email" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold block">
                          Your Email Address
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600">
                            <Mail className="w-4 h-4" />
                          </span>
                          <input
                            id="sync-email"
                            type="email"
                            required
                            placeholder="vance@vogue.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-11 pr-5 py-3.5 rounded-xl bg-[#030712]/50 border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-white text-sm outline-none transition-all duration-300 placeholder:text-gray-600 font-mono"
                          />
                        </div>
                      </div>

                      {/* Summary indicator */}
                      <div className="text-[11px] font-mono text-gray-500 py-1 flex items-center justify-between border-b border-dashed border-white/10">
                        <span>Selected Pass Count:</span>
                        <span className="text-brand-cyan font-bold">{selectedEvents.length} Event{selectedEvents.length > 1 ? 's' : ''}</span>
                      </div>

                      {/* Register Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full group relative inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-brand-cyan to-brand-blue text-brand-dark transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] hover:scale-[1.01] disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <span>Generating Credentials...</span>
                            <div className="w-4 h-4 border-2 border-brand-dark border-t-transparent rounded-full animate-spin" />
                          </>
                        ) : (
                          <>
                            <span>Request Invitations</span>
                            <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </>
                        )}
                      </button>
                    </form>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600">
                    <span>BF SECURE TICKET ARCHIVE</span>
                    <span>STUDIO BRIGHT FOCUS</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="ticket-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full"
                >
                  {/* Vintage / Cyber-luxury Ticket Design */}
                  <div className="relative rounded-3xl overflow-hidden border border-brand-cyan/40 bg-gradient-to-b from-[#0b122c] to-[#040818] p-8 text-left shadow-[0_0_40px_rgba(0,229,255,0.15)] flex flex-col justify-between h-full">
                    
                    {/* Decorative notches for tickets */}
                    <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-[#020510] border-r border-brand-cyan/40 -translate-y-1/2 z-20" />
                    <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-[#020510] border-l border-brand-cyan/40 -translate-y-1/2 z-20" />
                    <div className="absolute top-1/2 left-6 right-6 h-[1px] border-b border-dashed border-brand-cyan/30 -translate-y-1/2 pointer-events-none" />

                    {/* Top Portion */}
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 font-mono text-[9px] text-brand-cyan uppercase tracking-widest font-bold">
                          <Ticket className="w-3 h-3 text-brand-cyan animate-pulse" /> VIP invitation pass
                        </span>
                        <span className="font-mono text-[10px] text-gray-500 font-bold">{generatedPassCode}</span>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold block">invitation issued to:</span>
                        <h4 className="font-display text-2xl font-bold text-white tracking-wide">{name}</h4>
                        <p className="font-mono text-xs text-brand-cyan font-semibold">{email}</p>
                      </div>

                      <div className="space-y-2.5 pt-2">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold block">registered events:</span>
                        <div className="space-y-1.5">
                          {selectedEvents.map((id) => {
                            const found = events.find(e => e.id === id);
                            return found ? (
                              <div key={id} className="flex items-center gap-2 text-xs text-gray-300 font-light">
                                <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full shrink-0" />
                                <span className="line-clamp-1">{found.title}</span>
                              </div>
                            ) : null;
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Portion */}
                    <div className="space-y-6 pt-10">
                      
                      {/* Pseudo barcode graphic */}
                      <div className="space-y-2">
                        <div className="h-8 w-full bg-white/5 rounded flex items-center justify-between px-3 gap-[2px] overflow-hidden opacity-80 select-none">
                          {Array.from({ length: 42 }).map((_, i) => {
                            const heights = ['h-5', 'h-7', 'h-4', 'h-6'];
                            const selectedHeight = heights[(i + (i % 3)) % heights.length];
                            const widths = ['w-[1px]', 'w-[2px]', 'w-[3px]'];
                            const selectedWidth = widths[(i * randomNumeric(i)) % widths.length];
                            return (
                              <div
                                key={i}
                                className={`bg-brand-cyan/60 shrink-0 ${selectedHeight} ${selectedWidth}`}
                              />
                            );
                          })}
                        </div>
                        <div className="flex justify-between items-center font-mono text-[8px] text-gray-500 uppercase tracking-widest px-1">
                          <span>Verified Authentication</span>
                          <span>STB.BRG.FCS</span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-[11px] text-gray-400 font-light text-center leading-relaxed italic">
                          A confirmation packet and digital pass have been dispatched to your inbox.
                        </p>
                        
                        <button
                          onClick={() => {
                            setIsSuccess(false);
                            setName('');
                            setEmail('');
                          }}
                          className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-white font-mono text-[10px] uppercase tracking-widest font-bold text-center transition-all"
                        >
                          Register Another Pass <ArrowRight className="w-3.5 h-3.5 inline ml-1" />
                        </button>
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}

// Simple deterministic generator for pseudo barcodes
function randomNumeric(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return Math.floor((x - Math.floor(x)) * 3) + 1;
}
