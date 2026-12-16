import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RESORT_INFO } from '../data/resortData';
import { Sparkles, Users, Music, Utensils, CheckCircle2, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { StaggerContainer, StaggerItem } from './ScrollReveal';

interface BanquetWeddingsProps {
  onOpenBooking: () => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const BanquetWeddingsSection: React.FC<BanquetWeddingsProps> = () => {
  const [eventType, setEventType] = useState('Royal Destination Wedding');
  const [guestCount, setGuestCount] = useState('500 - 800 Guests');
  const [eventDate, setEventDate] = useState('');
  const [cateringType, setCateringType] = useState('Royal Desi & Multicuisine Live Stalls');
  const [quoteSuccess, setQuoteSuccess] = useState(false);

  const whatsappEstimateMsg = `Namaste! I would like to inquire about booking The Vindhyasarthak Resort Banquet & Lawn for:
• Event: ${eventType}
• Expected Guests: ${guestCount}
• Preferred Date: ${eventDate || 'Flexible'}
• Catering Preference: ${cateringType}
Please share banquet availability, package details, and custom wedding quote.`;

  const whatsappEstimateHref = `https://wa.me/${RESORT_INFO.whatsapp}?text=${encodeURIComponent(whatsappEstimateMsg)}`;

  const handleEstimateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSuccess(true);
  };

  return (
    <section id="banquets" className="py-14 sm:py-20 bg-neutral-950 border-t border-neutral-900 relative overflow-hidden">
      
      {/* Background subtle glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Grand Celebrations & Conclaves</span>
          </div>
          <h2 className="text-2xl sm:text-5xl font-bold text-white tracking-tight text-balance">
            Royal Destination Weddings <br />
            <span className="font-serif italic text-amber-400">& Grand Banquets</span>
          </h2>
          <p className="text-neutral-300 text-xs sm:text-base leading-relaxed">
            Mirzapur's premier banqueting address. With our sprawling 1,500+ capacity open lawns and a 500+ guest pillar-less air-conditioned crystal chandelier hall, we turn marriages, sangeet nights, and corporate summits into unforgettable spectacles.
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Visual Bento with Real Property Photography */}
          <div className="lg:col-span-7 space-y-6">
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4" staggerDelay={0.08}>
              
              {/* Card 1: AC Banquet Hall */}
              <StaggerItem>
                <div className="relative rounded-xl overflow-hidden border border-neutral-800 group h-64 bg-neutral-900">
                  <img
                    src="/image/about_bg.jpg"
                    alt="Air Conditioned Royal Crystal Chandelier Banquet Hall"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[11px] text-amber-400 font-semibold uppercase tracking-wider block">500+ Capacity</span>
                    <h3 className="text-base font-bold text-white">Grand AC Royal Hall</h3>
                    <p className="text-xs text-neutral-300">Pillar-less hall with crystal chandeliers & plush seating</p>
                  </div>
                </div>
              </StaggerItem>

              {/* Card 2: Celebration Lawn & Garden */}
              <StaggerItem>
                <div className="relative rounded-xl overflow-hidden border border-neutral-800 group h-64 bg-neutral-900">
                  <img
                    src="/image/blog/blog-2.jpg"
                    alt="Sprawling Landscaped Lawn & Celebration Garden"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[11px] text-amber-400 font-semibold uppercase tracking-wider block">1,500+ Guests</span>
                    <h3 className="text-base font-bold text-white">Royal Celebration Lawns</h3>
                    <p className="text-xs text-neutral-300">Lush green garden expanses & family recreation grounds</p>
                  </div>
                </div>
              </StaggerItem>

              {/* Card 3: Grand Atrium & Bridal Welcome */}
              <StaggerItem>
                <div className="relative rounded-xl overflow-hidden border border-neutral-800 group h-56 bg-neutral-900">
                  <img
                    src="/image/blog/blog-3.jpg"
                    alt="Double-Height Chandelier Atrium & Lobby"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[11px] text-amber-400 font-semibold uppercase tracking-wider block">Royal Welcome</span>
                    <h3 className="text-sm font-bold text-white">Grand Chandelier Atrium</h3>
                    <p className="text-xs text-neutral-300">Impressive reception lobby & 22 guest rooms upstairs</p>
                  </div>
                </div>
              </StaggerItem>

              {/* Card 4: Dining & Live Catering */}
              <StaggerItem>
                <div className="relative rounded-xl overflow-hidden border border-neutral-800 group h-56 bg-neutral-900">
                  <img
                    src="/image/gallery_optimized/26.jpg"
                    alt="Authentic Banquet Dining & Baati Chokha Feast"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[11px] text-amber-400 font-semibold uppercase tracking-wider block">Royal Feasts</span>
                    <h3 className="text-sm font-bold text-white">Master Banquet Catering</h3>
                    <p className="text-xs text-neutral-300">Authentic Desi spreads, chaat counters & global cuisines</p>
                  </div>
                </div>
              </StaggerItem>

            </StaggerContainer>

            {/* Banquet Inclusions Checklist */}
            <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-4 sm:p-5 grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-neutral-300">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Dedicated Event Manager</span>
              </div>
              <div className="flex items-center gap-2">
                <Music className="w-4 h-4 text-amber-400 shrink-0" />
                <span>DJ & Sound Floor Setup</span>
              </div>
              <div className="flex items-center gap-2">
                <Utensils className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Live Food Stalls</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>100% Generator Backup</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Luxury Bridal Suites</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Free Private Parking</span>
              </div>
            </div>
          </div>

          {/* Right Column: Instant Wedding & Event Quote Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-5 bg-neutral-900/90 border border-neutral-800 rounded-2xl p-6 sm:p-7 shadow-2xl"
          >
            <div className="space-y-1 mb-6">
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider block">
                Instant Event Estimate
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Plan Your Big Day With Us
              </h3>
              <p className="text-xs text-neutral-400">
                Get customized rates for lawns, AC hall, food catering, and room blocks in under 60 seconds.
              </p>
            </div>

            <form onSubmit={handleEstimateSubmit} className="space-y-4">
              
              <div>
                <label htmlFor="banquet-event-type" className="text-xs font-medium text-neutral-300 block mb-1">
                  Type of Celebration / Conclave
                </label>
                <select
                  id="banquet-event-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full min-h-[44px] bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-base sm:text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                >
                  <option>Royal Destination Wedding</option>
                  <option>Ring Ceremony / Engagement</option>
                  <option>Sangeet & Mehendi Night</option>
                  <option>Wedding Reception</option>
                  <option>Corporate Annual Conference & Retreat</option>
                  <option>Milestone Birthday / Anniversary</option>
                </select>
              </div>

              <div>
                <label htmlFor="banquet-guest-count" className="text-xs font-medium text-neutral-300 block mb-1">
                  Estimated Number of Guests
                </label>
                <select
                  id="banquet-guest-count"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full min-h-[44px] bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-base sm:text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                >
                  <option>100 - 250 Guests (Intimate Banquet)</option>
                  <option>300 - 500 Guests (Grand Hall)</option>
                  <option>500 - 800 Guests (Lawn + Hall Combo)</option>
                  <option>1000 - 1500+ Guests (Royal Grand Lawn)</option>
                </select>
              </div>

              <div>
                <label htmlFor="banquet-event-date" className="text-xs font-medium text-neutral-300 block mb-1">
                  Preferred Event Date (Approximate)
                </label>
                <input
                  id="banquet-event-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full min-h-[44px] bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-base sm:text-sm text-white focus:outline-none focus:border-amber-400 transition-colors tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="banquet-catering" className="text-xs font-medium text-neutral-300 block mb-1">
                  Catering & Menu Preference
                </label>
                <select
                  id="banquet-catering"
                  value={cateringType}
                  onChange={(e) => setCateringType(e.target.value)}
                  className="w-full min-h-[44px] bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-base sm:text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                >
                  <option>Royal Desi & Multicuisine Live Stalls (Pure Veg)</option>
                  <option>Gourmet Awadhi, Continental & Chinese Spread</option>
                  <option>High Tea & Executive Conference Buffet</option>
                  <option>Custom Menu Designed by Client</option>
                </select>
              </div>

              <AnimatePresence>
                {quoteSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="p-3 bg-emerald-950/60 border border-emerald-800/80 rounded-md text-xs text-emerald-300 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Connecting with Wedding & Banquet Specialist on WhatsApp...</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappEstimateHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setQuoteSuccess(true)}
                className="w-full min-h-[44px] py-3 px-4 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-neutral-950 font-bold text-xs sm:text-sm rounded-md shadow-lg shadow-amber-500/20 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get Instant WhatsApp Wedding Package</span>
              </motion.a>

              <div className="pt-3 border-t border-neutral-800 text-center">
                <span className="text-[11px] text-neutral-400 block mb-1">Prefer to talk with our Banquet Director directly?</span>
                <a
                  href={`tel:${RESORT_INFO.phones[1] || RESORT_INFO.phones[0]}`}
                  className="inline-flex items-center justify-center min-h-[40px] gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Banquet Desk: {RESORT_INFO.phones[1] || RESORT_INFO.phones[0]}</span>
                </a>
              </div>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
