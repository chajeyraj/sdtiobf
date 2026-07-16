import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Navigation, Compass, AlertCircle, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    // Simulate luxury API response transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] bg-brand-cyan/5 blur-[150px] rounded-full animate-pulse-glow" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35rem] h-[35rem] bg-brand-blue/5 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-brand-cyan uppercase tracking-[0.3em] font-semibold"
          >
            Initiate Contact
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            Commission <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white">Your Legacy</span>
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-lg font-light">
            Ready to design something timeless? File your details below to schedule an artistic consultation with our visual directors.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full mt-2" />
        </div>

        {/* Form Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Address, Hours, and HUD Map Mockup */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 text-left">
            
            {/* Studio particulars details */}
            <div className="glass-card p-8 border border-white/5 space-y-6">
              <h3 className="font-display text-xl font-bold text-white tracking-wide">STUDIO BRIGHT FOCUS</h3>
              
              <div className="space-y-4 font-sans text-sm text-gray-300">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan mt-1 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Google Location</p>
                    <a
                      href="https://maps.app.goo.gl/WQZVpXJ2T6DBcFEh7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-brand-cyan hover:underline mt-1 font-light leading-relaxed flex items-center gap-1 group"
                    >
                      <span>Click to view map direction</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan mt-1 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Studio Phone & Support</p>
                    <p className="text-xs text-gray-400 mt-1 font-mono font-light">+94753346250</p>
                    <p className="text-xs text-brand-cyan mt-0.5 font-light">24 * 7 customer service</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan mt-1 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Direct Dispatch</p>
                    <p className="text-xs text-gray-400 mt-1 font-mono font-light">sstudiobrightfocus@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan mt-1 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Opening Hours</p>
                    <p className="text-xs text-gray-400 mt-1 font-light">
                      7 days morning 09:00 - 09:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Futuristic HUD Google Maps Placeholder */}
            <a 
              href="https://maps.app.goo.gl/WQZVpXJ2T6DBcFEh7"
              target="_blank"
              rel="noopener noreferrer"
              className="group/hud glass-card p-6 border border-white/5 relative aspect-video flex flex-col justify-between overflow-hidden shadow-lg bg-[#010309]/80 shrink-0 hover:border-brand-cyan/30 transition-all duration-300 block"
            >
              {/* Radar Grid Graphic lines overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(0,229,255,0.06)_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />
              
              {/* Spinning Radar radar sweep animation */}
              <div className="absolute top-1/2 left-1/2 w-64 h-64 border border-brand-cyan/10 rounded-full -translate-x-1/2 -translate-y-1/2 animate-ping" style={{ animationDuration: '4s' }} />
              <div className="absolute top-1/2 left-1/2 w-40 h-40 border border-brand-cyan/10 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 w-20 h-20 border border-brand-cyan/15 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
              
              {/* Horizontal / Vertical crosshairs */}
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-brand-cyan/5 pointer-events-none" />
              <div className="absolute top-0 left-1/2 w-[1px] h-full bg-brand-cyan/5 pointer-events-none" />

              <div className="flex justify-between items-start z-10 font-mono text-[9px] text-gray-500">
                <span className="text-brand-cyan font-bold tracking-widest uppercase flex items-center gap-1.5">
                  <Navigation className="w-3 h-3 text-brand-cyan animate-pulse" />
                  HUD GPS LOCATOR
                </span>
                <span>TAP TO OPEN DIRECTIONS</span>
              </div>

              {/* Centered blinking node represent location */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center z-10">
                <span className="w-4 h-4 bg-brand-cyan/20 border-2 border-brand-cyan rounded-full flex items-center justify-center relative shadow-[0_0_20px_rgba(0,229,255,0.8)] group-hover/hud:scale-110 transition-transform">
                  <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-pulse" />
                </span>
                <span className="text-[10px] font-display font-bold text-white tracking-widest uppercase mt-2.5 px-2 py-0.5 rounded bg-brand-dark/90 border border-brand-cyan/30 text-center shadow-lg group-hover/hud:border-brand-cyan transition-colors">
                  BRIGHT FOCUS
                </span>
              </div>

              <div className="flex justify-between items-end z-10 font-mono text-[9px] text-gray-500">
                <span>ZOOM ACCURACY: 100%</span>
                <span className="text-brand-cyan flex items-center gap-1 group-hover/hud:translate-x-0.5 transition-transform">
                  <Compass className="w-3.5 h-3.5 text-brand-cyan animate-spin" style={{ animationDuration: '12s' }} />
                  OPEN MAPS
                </span>
              </div>
            </a>

          </div>

          {/* Right Column: Glassmorphic Contact Form */}
          <div className="lg:col-span-7 flex">
            <div className="glass-card p-8 md:p-10 border border-white/10 w-full flex flex-col justify-between hover:border-brand-cyan/20 transition-all duration-500 shadow-xl text-left">
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white tracking-wide">Inquire Campaign</h3>
                  <p className="text-xs text-gray-400 font-light mt-1.5">
                    Transmit your requirements. Our visual coordinators will reply within 24 business hours.
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {submitStatus === 'success' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-8 rounded-2xl bg-brand-cyan/5 border border-brand-cyan/20 text-center flex flex-col items-center justify-center space-y-4 my-6"
                    >
                      <div className="p-4 rounded-full bg-brand-cyan/20 text-brand-cyan animate-bounce">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h4 className="font-display text-xl font-bold text-white">Transmission Successful</h4>
                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-sm">
                        Your inquiry coordinates have been fully synchronized with our art directors. Check your email inbox for scheduling updates.
                      </p>
                      <button
                        onClick={() => setSubmitStatus('idle')}
                        className="px-6 py-2.5 rounded-xl bg-brand-cyan text-brand-dark font-bold text-xs uppercase tracking-widest shadow-md hover:scale-105 active:scale-95 transition-all mt-4"
                      >
                        Send Another Dispatch
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {submitStatus === 'error' && (
                        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 text-xs font-mono">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>Error: Please complete all mandatory fields.</span>
                        </div>
                      )}

                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold block">
                          Full Name <span className="text-brand-cyan">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Alexandra Sterling"
                          className="w-full px-5 py-3.5 rounded-xl bg-[#030712]/50 border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-white text-sm outline-none transition-all duration-300 placeholder:text-gray-600 font-sans"
                        />
                      </div>

                      {/* Dual Email / Phone inputs */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label htmlFor="email" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold block">
                            Email Address <span className="text-brand-cyan">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="alexandra@vogue.com"
                            className="w-full px-5 py-3.5 rounded-xl bg-[#030712]/50 border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-white text-sm outline-none transition-all duration-300 placeholder:text-gray-600 font-mono"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="phone" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold block">
                            Phone Number
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+1 (555) 012-3456"
                            className="w-full px-5 py-3.5 rounded-xl bg-[#030712]/50 border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-white text-sm outline-none transition-all duration-300 placeholder:text-gray-600 font-mono"
                          />
                        </div>
                      </div>

                      {/* Message input */}
                      <div className="space-y-1.5">
                        <label htmlFor="message" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold block">
                          Campaign Specifics / message <span className="text-brand-cyan">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Outline your venue, style aspirations, and timeline requirements..."
                          className="w-full px-5 py-3.5 rounded-xl bg-[#030712]/50 border border-white/5 focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan text-white text-sm outline-none transition-all duration-300 placeholder:text-gray-600 font-sans resize-none"
                        />
                      </div>

                      {/* Send Button */}
                      <div className="pt-3">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-brand-cyan to-brand-blue text-brand-dark transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.2)] hover:shadow-[0_0_25px_rgba(0,229,255,0.5)] hover:scale-[1.01] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <span>Transmitting Packets...</span>
                              <div className="w-4 h-4 border-2 border-brand-dark border-t-transparent rounded-full animate-spin" />
                            </>
                          ) : (
                            <>
                              <span>Send Dispatch</span>
                              <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </AnimatePresence>
              </div>

              {/* Verification watermark */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600">
                <span>ENCRYPTION STATUS // SECURE SHA-256</span>
                <span>© STUDIO BRIGHT FOCUS</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
