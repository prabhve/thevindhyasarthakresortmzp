import React, { useState } from 'react';
import { FAQS } from '../data/resortData';
import { Sparkles, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { StaggerContainer, StaggerItem } from './ScrollReveal';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-14 sm:py-20 lg:py-24 bg-neutral-50 text-neutral-900 border-b border-neutral-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Helpful Information</span>
          </div>
          <h2 id="faq-heading" className="text-2xl sm:text-4xl font-bold text-neutral-950 tracking-tight">
            Frequently Asked <span className="font-serif italic text-neutral-700">Questions</span>
          </h2>
          <p className="text-neutral-600 text-xs sm:text-sm">
            Everything you need to know before visiting or planning an event at Vindhyasarthak Resort.
          </p>
        </div>

        {/* Accordions in Clean White Cards */}
        <StaggerContainer className="space-y-3" staggerDelay={0.05}>
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <StaggerItem key={idx}>
                <div
                  className={`bg-white border rounded-xl overflow-hidden transition-colors shadow-xs ${
                    isOpen ? 'border-neutral-400 shadow-sm' : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleAccordion(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-neutral-950 font-sans">
                      {faq.q}
                    </h3>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      className="shrink-0"
                    >
                      <ChevronDown
                        className={`w-5 h-5 transition-colors ${
                          isOpen ? 'text-neutral-950' : 'text-neutral-500'
                        }`}
                      />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
};
