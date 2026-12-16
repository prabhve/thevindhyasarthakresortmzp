import React, { useState, useEffect } from 'react';
import { RESORT_INFO } from '../data/resortData';
import { MessageCircle, Phone, ChevronUp, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FloatingActionsProps {
  onOpenBooking: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenBooking }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* =========================================================================
          DESKTOP FLOATING CONTROLS (Right side floating cluster)
          ========================================================================= */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3 pointer-events-none">

        {/* Scroll to Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.75, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.75, y: 12 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={scrollToTop}
              className="pointer-events-auto p-3 rounded-full bg-neutral-900/95 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700/80 shadow-2xl backdrop-blur-md cursor-pointer"
              aria-label="Scroll to top"
              title="Back to top"
            >
              <ChevronUp className="w-5 h-5 text-amber-400" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp Icon Button */}
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.2 }}
          href={`https://wa.me/${RESORT_INFO.whatsapp}?text=${encodeURIComponent(RESORT_INFO.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto flex items-center justify-center p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl shadow-emerald-950/50 cursor-pointer border border-emerald-400/30"
          aria-label="Chat on WhatsApp"
          title="Instant WhatsApp Support"
        >
          <MessageCircle className="w-6 h-6 fill-white shrink-0" />
        </motion.a>
      </div>

      {/* =========================================================================
          MOBILE PERSISTENT LUXURY DOCK
          Engineered for visual balance, equal spacing, and consistent icon alignment
          ========================================================================= */}
      {/* Mobile Scroll to Top floating pill */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.75, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 10 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="sm:hidden fixed bottom-[82px] right-3.5 z-40 min-h-[42px] min-w-[42px] flex items-center justify-center rounded-full bg-neutral-900/90 text-amber-400 border border-neutral-700 shadow-xl backdrop-blur-md cursor-pointer"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Action Bar: Spacious, perfectly aligned & uncrowded */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/98 backdrop-blur-md border-t border-neutral-200/90 px-3 pt-2 pb-[max(0.55rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <div className="max-w-md mx-auto flex items-center justify-between gap-2">

          {/* Action 1: Call 24/7 */}
          <a
            href={`tel:${RESORT_INFO.phones[0]}`}
            className="flex-1 max-w-[78px] h-11 flex flex-col items-center justify-center rounded-xl text-neutral-700 hover:text-neutral-950 hover:bg-neutral-50 active:bg-neutral-100 transition-all active:scale-[0.97]"
            aria-label="Call resort front desk"
          >
            <Phone className="w-[18px] h-[18px] text-amber-600 mb-1 shrink-0 stroke-[2.2]" />
            <span className="text-[11px] font-semibold text-neutral-700 leading-none whitespace-nowrap">Call 24/7</span>
          </a>

          {/* Action 2: WhatsApp */}
          <a
            href={`https://wa.me/${RESORT_INFO.whatsapp}?text=${encodeURIComponent(RESORT_INFO.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 max-w-[78px] h-11 flex flex-col items-center justify-center rounded-xl text-neutral-700 hover:text-neutral-950 hover:bg-neutral-50 active:bg-neutral-100 transition-all active:scale-[0.97]"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="w-[18px] h-[18px] text-emerald-600 mb-1 shrink-0 stroke-[2.2]" />
            <span className="text-[11px] font-semibold text-neutral-700 leading-none whitespace-nowrap">WhatsApp</span>
          </a>

          {/* Action 3: Book Stay (Unified h-11 height, fits 320px+ screens cleanly) */}
          <button
            type="button"
            onClick={onOpenBooking}
            className="flex-[1.35] min-w-[116px] h-11 px-4 bg-neutral-950 hover:bg-neutral-800 active:bg-black text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            aria-label="Book your stay"
          >
            <Calendar className="w-4 h-4 text-amber-400 shrink-0 stroke-[2.2]" />
            <span className="font-bold text-white tracking-wide whitespace-nowrap">Book Stay</span>
          </button>

        </div>
      </div>
    </>
  );
};
