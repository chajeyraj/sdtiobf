import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

interface AccordionItemProps {
  key?: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ question, answer, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="glass-card border border-white/5 overflow-hidden transition-all duration-300">
      <button
        onClick={onToggle}
        className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors duration-300"
      >
        <div className="flex items-start gap-4">
          <HelpCircle className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${isOpen ? 'text-brand-cyan' : 'text-gray-500'}`} />
          <span className="font-display text-sm sm:text-base font-bold text-white tracking-wide">
            {question}
          </span>
        </div>
        <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-180 text-brand-cyan' : ''}`} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pb-6 pl-14 text-left border-t border-white/5 pt-4">
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const handleToggle = (id: string) => {
    setOpenId(prev => prev === id ? null : id);
  };

  return (
    <section id="faq" className="relative py-24 bg-[#020510] overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-[30%] left-[-15%] w-[40rem] h-[40rem] bg-brand-cyan/5 blur-[150px] rounded-full" />
      <div className="absolute bottom-[30%] right-[-15%] w-[35rem] h-[35rem] bg-brand-blue/5 blur-[150px] rounded-full animate-pulse-glow" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-brand-cyan uppercase tracking-[0.3em] font-semibold"
          >
            Curious Minds
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-white">Queries</span>
          </motion.h2>
          <p className="text-gray-400 text-sm max-w-lg font-light">
            Everything you need to understand regarding the scheduling, cinematography workflows, and premium design bindings.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full mt-2" />
        </div>

        {/* Accordion List wrapper */}
        <div className="space-y-4 text-left">
          {FAQS.map((faq) => (
            <AccordionItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={openId === faq.id}
              onToggle={() => handleToggle(faq.id)}
            />
          ))}
        </div>

        {/* Additional support note */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-xs font-mono tracking-wide uppercase flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
            Have a custom campaign idea? 
            <a href="#contact" className="text-brand-cyan underline hover:text-white transition-colors ml-1">Connect with our art directors</a>
          </p>
        </div>

      </div>
    </section>
  );
}
