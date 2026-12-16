import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RESORT_INFO } from '../data/resortData';
import { Utensils, Flame, Sparkles, Check, Clock, X, ArrowRight } from 'lucide-react';
import { StaggerContainer, StaggerItem } from './ScrollReveal';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const DiningSection: React.FC = () => {
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [menuTab, setMenuTab] = useState<'desi' | 'multicuisine' | 'poolside'>('desi');

  useEffect(() => {
    if (!showMenuModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowMenuModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showMenuModal]);

  const menuHighlights = {
    desi: [
      { name: "Signature Baati & Chokha Platter", desc: "Wood-fired wheat baatis dipped in pure desi ghee with roasted brinjal-tomato chokha, dal & raita", price: "₹290" },
      { name: "Handi Dum Biryani", desc: "Slow-cooked in sealed clay pot with aromatic saffron and ground spices", price: "₹380" },
      { name: "Purvanchali Paneer Lababdar", desc: "Cottage cheese simmered in velvety tomato-cashew gravy with dried fenugreek", price: "₹320" },
      { name: "Dal Tadka Banarasi Style", desc: "Yellow lentils tempered with desi ghee, cumin, burnt garlic and red chilies", price: "₹240" },
      { name: "Awadhi Dum Aloo", desc: "Baby potatoes filled with khoya and dry fruits in spiced korma sauce", price: "₹280" },
      { name: "Shahi Tukda & Gulab Jamun", desc: "Crispy ghee-fried brioche soaked in rabri and cardamom saffron syrup", price: "₹180" },
    ],
    multicuisine: [
      { name: "Charcoal Paneer Tikka Shashlik", desc: "Tandoor-roasted spiced cottage cheese skewers served with mint chutney & onion rings", price: "₹330" },
      { name: "Crispy Golden Masala Dosa", desc: "Crisp South Indian rice crepe with spiced potato filling, hot sambar & coconut chutney", price: "₹210" },
      { name: "Kadhai Paneer & Butter Naan", desc: "Wok-tossed paneer cubes with bell peppers, crushed coriander and fresh naan", price: "₹340" },
      { name: "Crispy Vegetable Cutlet Platter", desc: "Herb-crusted golden vegetable patties garnished with hand-carved garden salad", price: "₹240" },
      { name: "Hakka Noodles & Manchurian", desc: "Stir-fried noodles with crisp vegetable dumplings in rich ginger-garlic gravy", price: "₹310" },
      { name: "Arrabbiata Penne Pasta", desc: "Al dente penne in fiery garlic-infused tomato sauce with olives", price: "₹320" },
    ],
    poolside: [
      { name: "Vindhya Sunset Mocktail", desc: "Layered orange, cranberry, lime and sparkling ginger fizz", price: "₹190" },
      { name: "Fresh Mint Mojito", desc: "Muddled fresh garden mint, lime wedges, crushed ice and club soda", price: "₹170" },
      { name: "Kulhad Masala Chai & Pakoras", desc: "Earthen clay cup spiced tea served with hot onion and spinach fritters", price: "₹160" },
      { name: "Cold Brew Frappe", desc: "Blended arabica cold brew with Belgian chocolate drizzle", price: "₹180" },
      { name: "Paneer & Corn Club Sandwich", desc: "Triple layered toasted sandwich with spiced corn and herb cheese", price: "₹220" },
    ],
  };

  return (
    <section id="dining" aria-labelledby="dining-heading" className="py-14 sm:py-20 lg:py-24 bg-white text-neutral-900 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Culinary Excellence</span>
          </div>
          <h2 id="dining-heading" className="text-2xl sm:text-4xl font-bold text-neutral-950 tracking-tight text-balance">
            Flavors of The Vindhyas <br />
            <span className="font-serif italic text-neutral-700">& Global Epicurean Delights</span>
          </h2>
          <p className="text-neutral-600 text-xs sm:text-base mt-2">
            From our village-theme Desi Traditional dining hall serving Mirzapur's celebrated Baati Chokha to tandoori, South Indian, and Continental feasts.
          </p>
        </div>

        {/* 2 Main Dining Cards */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-8" staggerDelay={0.12}>
          
          {/* Card 1: Desi Traditional Restaurant */}
          <StaggerItem className="h-full">
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="h-full bg-neutral-50 border border-neutral-200 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-neutral-400 transition-colors shadow-sm hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden bg-neutral-200">
                <img
                  src="/image/gallery_optimized/18.jpg"
                  alt="Desi Traditional Restaurant Village Theme Interior serving Baati Chokha at The Vindhyasarthak Resort Mirzapur"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 bg-neutral-950 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-md">
                  Village Theme · Pure Desi Ghee
                </div>
              </div>

              <div className="p-5 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500 mb-2 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Baati Chokha & Handi Specialities</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Clock className="w-4 h-4 text-neutral-400 shrink-0" />
                      <span>11:00 AM – 10:30 PM</span>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 group-hover:text-amber-700 transition-colors">
                    Desi Traditional Restaurant
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                    Experience authentic Purvanchali and Awadhi dining inside our air-conditioned mud-art and bamboo hall with traditional gaddi bolsters, khatiya seating, and clay kulhads.
                  </p>

                  <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-2.5 mt-4 text-xs text-neutral-700">
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Signature Baati & Chokha</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Clay Pot Handi Biryani</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Pure Desi Ghee Thalis</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Fresh Earthen Kulhad Chai</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 sm:pt-5 border-t border-neutral-200 flex items-center justify-between gap-3">
                  <button
                    onClick={() => {
                      setMenuTab('desi');
                      setShowMenuModal(true);
                    }}
                    className="min-h-[44px] text-xs font-bold text-neutral-950 hover:text-amber-700 flex items-center gap-1 cursor-pointer group/btn"
                  >
                    <span>View Desi Menu</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-600 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>
                  <a
                    href={`tel:${RESORT_INFO.phones[0]}`}
                    className="min-h-[44px] px-4 py-2 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center whitespace-nowrap"
                  >
                    Reserve Table
                  </a>
                </div>
              </div>
            </motion.article>
          </StaggerItem>

          {/* Card 2: Multicuisine & Terrace Lounge */}
          <StaggerItem className="h-full">
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="h-full bg-neutral-50 border border-neutral-200 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-neutral-400 transition-colors shadow-sm hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden bg-neutral-200">
                <img
                  src="/image/gallery_optimized/131.jpg"
                  alt="Charcoal Tandoori Paneer Tikka Multicuisine Restaurant at The Vindhyasarthak Resort Mirzapur"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 bg-neutral-950 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-md">
                  Gourmet Global & Tandoor
                </div>
              </div>

              <div className="p-5 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500 mb-2 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Utensils className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>North Indian, South Indian & Pan-Asian</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Clock className="w-4 h-4 text-neutral-400 shrink-0" />
                      <span>7:00 AM – 11:00 PM</span>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 group-hover:text-amber-700 transition-colors">
                    Multicuisine & Poolside Bar
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                    A contemporary dining hall and poolside lounge serving lavish breakfast buffets, smoky charcoal tandoori platters, crisp masala dosas, wok noodles, and refreshing mocktails.
                  </p>

                  <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-2.5 mt-4 text-xs text-neutral-700">
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Breakfast Buffet & Room Service</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Live Clay Oven Tandoori Kababs</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Poolside Sunset Mocktails</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Private Family Celebrations</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 sm:pt-5 border-t border-neutral-200 flex items-center justify-between gap-3">
                  <button
                    onClick={() => {
                      setMenuTab('multicuisine');
                      setShowMenuModal(true);
                    }}
                    className="min-h-[44px] text-xs font-bold text-neutral-950 hover:text-amber-700 flex items-center gap-1 cursor-pointer group/btn"
                  >
                    <span>View Global Menu</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-600 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>
                  <a
                    href={`tel:${RESORT_INFO.phones[0]}`}
                    className="min-h-[44px] px-4 py-2 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center whitespace-nowrap"
                  >
                    Reserve Table
                  </a>
                </div>
              </div>
            </motion.article>
          </StaggerItem>

        </StaggerContainer>

        {/* Animated Interactive Menu Modal */}
        <AnimatePresence>
          {showMenuModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setShowMenuModal(false)}
              className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/70 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl max-h-[92dvh] flex flex-col bg-white text-neutral-900 border border-neutral-200 rounded-2xl p-4 sm:p-8 shadow-2xl"
              >
                <button
                  onClick={() => setShowMenuModal(false)}
                  className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 min-h-[44px] min-w-[44px] flex items-center justify-center text-neutral-500 hover:text-neutral-950 bg-neutral-100 hover:bg-neutral-200 rounded-full border border-neutral-200 transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="mb-4 sm:mb-6 pr-12 shrink-0">
                  <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                    The Vindhyasarthak Resort Culinary
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 mt-1">
                    Signature Menu Selections
                  </h3>
                  <p className="text-xs text-neutral-600 mt-1">
                    Freshly made with farm produce and pure ingredients. Available for dine-in & in-room dining.
                  </p>

                  {/* Segmented Tabs */}
                  <div className="flex items-center gap-1 sm:gap-2 mt-4 p-1 bg-neutral-100 border border-neutral-200 rounded-lg overflow-x-auto no-scrollbar">
                    <button
                      onClick={() => setMenuTab('desi')}
                      className={`flex-1 min-w-[85px] min-h-[38px] py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer text-center whitespace-nowrap ${
                        menuTab === 'desi' ? 'bg-white text-neutral-950 font-bold shadow-sm' : 'text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      Desi Menu
                    </button>
                    <button
                      onClick={() => setMenuTab('multicuisine')}
                      className={`flex-1 min-w-[95px] min-h-[38px] py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer text-center whitespace-nowrap ${
                        menuTab === 'multicuisine' ? 'bg-white text-neutral-950 font-bold shadow-sm' : 'text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      Multicuisine
                    </button>
                    <button
                      onClick={() => setMenuTab('poolside')}
                      className={`flex-1 min-w-[90px] min-h-[38px] py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer text-center whitespace-nowrap ${
                        menuTab === 'poolside' ? 'bg-white text-neutral-950 font-bold shadow-sm' : 'text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      Poolside Bar
                    </button>
                  </div>
                </div>

                {/* Animated Menu List Tab Switch */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={menuTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: LUXURY_EASE }}
                    className="space-y-3 overflow-y-auto pr-1 flex-1"
                  >
                    {menuHighlights[menuTab].map((item, idx) => (
                      <div key={idx} className="p-3.5 bg-neutral-50 border border-neutral-200 rounded-xl flex items-start justify-between gap-3 sm:gap-4">
                        <div>
                          <h4 className="text-sm font-bold text-neutral-950">{item.name}</h4>
                          <p className="text-xs text-neutral-600 mt-0.5">{item.desc}</p>
                        </div>
                        <span className="font-mono tabular-nums text-sm font-bold text-neutral-950 whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                <div className="pt-4 sm:pt-5 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between mt-4 gap-3 shrink-0">
                  <span className="text-xs text-neutral-500">
                    Pure vegetarian & custom Jain options available upon request.
                  </span>
                  <a
                    href={`tel:${RESORT_INFO.phones[0]}`}
                    className="w-full sm:w-auto min-h-[44px] px-4 py-2 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold rounded-lg shrink-0 inline-flex items-center justify-center"
                  >
                    Call Order Desk
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
