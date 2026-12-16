import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS, RESORT_INFO } from '../data/resortData';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Play } from 'lucide-react';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'rooms' | 'banquet' | 'dining' | 'lounge' | 'outdoors'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const filterOptions = [
    { id: 'all', label: 'All Showcase' },
    { id: 'rooms', label: 'Suites & Lobby' },
    { id: 'banquet', label: 'Royal Banquet' },
    { id: 'dining', label: 'Desi & Global Dining' },
    { id: 'lounge', label: 'Game Lounge' },
    { id: 'outdoors', label: 'Facade & Gardens' },
  ] as const;

  const filteredItems = filter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filter);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : null));
  }, [filteredItems.length]);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null));
  }, [filteredItems.length]);

  // Keyboard support for Lightbox and Video modal
  useEffect(() => {
    if (lightboxIndex === null && !showVideoModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setShowVideoModal(false);
      } else if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') nextLightbox();
        if (e.key === 'ArrowLeft') prevLightbox();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, showVideoModal, nextLightbox, prevLightbox]);

  return (
    <section id="gallery" className="py-14 sm:py-20 lg:py-24 bg-white text-neutral-900 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 uppercase tracking-widest mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Visual Journey</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-950 tracking-tight text-balance">
              Life at Vindhyasarthak <br />
              <span className="font-serif italic text-neutral-700">Captured in Light & Nature</span>
            </h2>
            <p className="text-neutral-600 text-xs sm:text-sm mt-2">
              Explore authentic views of our suites, grand chandelier banquet hall, Desi Baati Chokha lounge, and landscaped lawns.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowVideoModal(true)}
            className="w-full sm:w-auto justify-center px-4 py-3 sm:py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 rounded-lg text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer min-h-[44px]"
          >
            <Play className="w-4 h-4 fill-neutral-900" />
            <span>Watch Resort Walkthrough Video</span>
          </motion.button>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 sm:mb-8 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => {
                setFilter(opt.id);
                setLightboxIndex(null);
              }}
              className={`min-h-[42px] px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                filter === opt.id
                  ? 'bg-neutral-950 text-white shadow-sm'
                  : 'bg-neutral-100 text-neutral-700 hover:text-neutral-950 hover:bg-neutral-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Image Grid with Smooth Layout Animation */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                whileHover={{ y: -4 }}
                onClick={() => openLightbox(idx)}
                className="group relative h-64 sm:h-72 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 cursor-pointer hover:border-neutral-400 shadow-sm hover:shadow-xl transition-shadow"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div className="pr-2">
                    <span className="text-[10px] text-amber-400 uppercase tracking-widest font-semibold block">
                      {item.categoryLabel}
                    </span>
                    <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <div className="p-2 rounded-lg bg-white/20 text-white group-hover:bg-white group-hover:text-neutral-950 border border-white/30 backdrop-blur-sm transition-colors shrink-0">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fullscreen Animated Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && filteredItems[lightboxIndex] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-lg"
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 min-h-[44px] min-w-[44px] flex items-center justify-center text-neutral-300 hover:text-white bg-neutral-900/90 rounded-full border border-neutral-700 transition-colors z-50 cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevLightbox();
                }}
                className="hidden sm:flex items-center justify-center absolute left-5 top-1/2 -translate-y-1/2 min-h-[48px] min-w-[48px] text-white bg-neutral-900/80 hover:bg-neutral-800 rounded-full border border-neutral-700 transition-colors z-50 cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextLightbox();
                }}
                className="hidden sm:flex items-center justify-center absolute right-5 top-1/2 -translate-y-1/2 min-h-[48px] min-w-[48px] text-white bg-neutral-900/80 hover:bg-neutral-800 rounded-full border border-neutral-700 transition-colors z-50 cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-5xl max-h-[90dvh] flex flex-col items-center"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={filteredItems[lightboxIndex].id}
                    src={filteredItems[lightboxIndex].src}
                    alt={filteredItems[lightboxIndex].title}
                    initial={{ opacity: 0.4, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4, scale: 0.97 }}
                    transition={{ duration: 0.24, ease: LUXURY_EASE }}
                    className="max-h-[64dvh] sm:max-h-[75vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
                  />
                </AnimatePresence>
                <div className="mt-4 text-center px-2 sm:px-4">
                  <span className="text-[11px] sm:text-xs text-amber-400 uppercase tracking-widest font-semibold tabular-nums">
                    {filteredItems[lightboxIndex].categoryLabel} · Photo {lightboxIndex + 1} of {filteredItems.length}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    {filteredItems[lightboxIndex].title}
                  </h4>
                  <p className="text-xs text-neutral-300 mt-0.5 max-w-xl mx-auto">
                    {filteredItems[lightboxIndex].caption}
                  </p>
                </div>

                {/* Thumb-friendly Prev/Next controls on mobile */}
                <div className="sm:hidden flex items-center justify-center gap-4 mt-4 w-full">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      prevLightbox();
                    }}
                    className="flex-1 max-w-[140px] min-h-[44px] px-4 py-2 text-xs font-semibold text-white bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-700 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      nextLightbox();
                    }}
                    className="flex-1 max-w-[140px] min-h-[44px] px-4 py-2 text-xs font-semibold text-white bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-700 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Video Tour Modal */}
        <AnimatePresence>
          {showVideoModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setShowVideoModal(false)}
              className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/95 backdrop-blur-md"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl text-white"
              >
                <button
                  onClick={() => setShowVideoModal(false)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 min-h-[44px] min-w-[44px] flex items-center justify-center text-neutral-300 hover:text-white bg-neutral-900/90 rounded-full border border-neutral-700 transition-colors z-50 cursor-pointer"
                  aria-label="Close video"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <div className="p-4 pr-14 bg-neutral-900 border-b border-neutral-800">
                  <h4 className="text-sm sm:text-base font-bold text-white">
                    The Vindhyasarthak Resort & Banquet Walkthrough Tour
                  </h4>
                  <p className="text-xs text-neutral-400">
                    Property capture & facilities overview · Mirzapur, Uttar Pradesh
                  </p>
                </div>

                <div className="aspect-video bg-black flex items-center justify-center">
                  <video
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  >
                    <source src={RESORT_INFO.media.video} type="video/mp4" />
                    Your browser does not support HTML5 video.
                  </video>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
