import React from 'react';
import { RESORT_INFO } from '../data/resortData';
import { MapPin, Phone, Mail, MessageCircle, Calendar, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 text-neutral-400 text-xs">

      {/* Upper Quick CTA strip */}
      <div className="border-b border-neutral-900/80 py-8 sm:py-10 bg-neutral-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Planning a Stay or Grand Wedding Celebration?
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm mt-1">
              Connect directly with our 24/7 front office for room tariffs, wedding lawns, and custom group packages.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenBooking}
              className="w-full sm:w-auto min-h-[44px] justify-center px-5 py-2.5 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-xs sm:text-sm rounded-lg shadow-sm transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 text-amber-600" />
              <span>Book Online</span>
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/${RESORT_INFO.whatsapp}?text=${encodeURIComponent(RESORT_INFO.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[44px] justify-center px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Reservation Desk</span>
            </motion.a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">

          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <span className="font-display text-xl sm:text-2xl font-bold text-white block tracking-tight">
                The Vindhyasarthak Resort
              </span>
              <span className="text-[10px] tracking-widest text-amber-400 uppercase font-semibold mt-0.5 block">
                Hotel & Banquets · Mirzapur
              </span>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed pr-6">
              A 22-room serene retreat nestled amidst Vindhya foothills on Robertganj Road near BHU South Campus Barkachha (1.2 km), Mirzapur. Offering royal 1,500+ guest marriage lawns, pillar-less AC banquet hall, swimming pool, and signature Desi Baati Chokha dining.
            </p>

            <div className="pt-2 text-neutral-300 space-y-1.5 text-xs">
              <a
                href={RESORT_INFO.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-amber-400 transition-colors group"
              >
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <address className="not-italic inline-flex items-center gap-1.5 flex-wrap">
                  <span>{RESORT_INFO.address.street}, {RESORT_INFO.address.city}-{RESORT_INFO.address.pincode}, UP</span>
                  <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 shrink-0" />
                </address>
              </a>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="tabular-nums">
                  <a href={`tel:${RESORT_INFO.phones[0]}`} className="hover:text-amber-400 transition-colors">
                    {RESORT_INFO.phones[0]}
                  </a>
                  {' / '}
                  <a href={`tel:${RESORT_INFO.phones[1]}`} className="hover:text-amber-400 transition-colors">
                    {RESORT_INFO.phones[1]}
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${RESORT_INFO.email}`} className="hover:text-amber-400 transition-colors">
                  {RESORT_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Col 2: Accommodations */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
              Accommodations
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#rooms" className="hover:text-amber-400 transition-colors">
                  Deluxe Room (King Bed)
                </a>
              </li>
              <li>
                <a href="#rooms" className="hover:text-amber-400 transition-colors">
                  Super Deluxe Room (Lounge Suite)
                </a>
              </li>
              <li>
                <a href="#rooms" className="hover:text-amber-400 transition-colors">
                  Royal Family Suite
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="text-amber-400 hover:underline font-semibold cursor-pointer text-left"
                >
                  Check Instant Tariff & Availability →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Experiences & Banquets */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
              Royal Facilities
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#banquets" className="hover:text-amber-400 transition-colors">
                  Royal Wedding Lawns (1,500+ Pax)
                </a>
              </li>
              <li>
                <a href="#banquets" className="hover:text-amber-400 transition-colors">
                  AC Banquet Hall (500+ Pax)
                </a>
              </li>
              <li>
                <a href="#dining" className="hover:text-amber-400 transition-colors">
                  Desi Baati Chokha Restaurant
                </a>
              </li>
              <li>
                <a href="#dining" className="hover:text-amber-400 transition-colors">
                  Multicuisine Dining & Bar
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-amber-400 transition-colors">
                  Swimming Pool & Kids Garden
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-amber-400 transition-colors">
                  Desi Lounge & Game Club
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Pilgrimage & Sightseeing */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
              Mirzapur & Transit
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#sightseeing" className="hover:text-amber-400 transition-colors">
                  BHU South Campus (1.2 km)
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-400 transition-colors">
                  Mirzapur Rly Station (11 km)
                </a>
              </li>
              <li>
                <a href="#sightseeing" className="hover:text-amber-400 transition-colors">
                  Wyndham Falls (14 km)
                </a>
              </li>
              <li>
                <a href="#sightseeing" className="hover:text-amber-400 transition-colors">
                  Maa Vindhyavasini Temple (18 km)
                </a>
              </li>
              <li>
                <a href="#sightseeing" className="hover:text-amber-400 transition-colors">
                  Sirsi Dam & Waterfalls (32 km)
                </a>
              </li>
              <li>
                <a href="#sightseeing" className="hover:text-amber-400 transition-colors">
                  Lakhaniya Dari & Chunar Fort
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Legal & Copyright Strip */}
        <div className="pt-8 sm:pt-12 mt-10 sm:mt-12 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-[11px] text-neutral-500 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} The Vindhyasarthak Resort Hotel & Banquet. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1.5">
            <a
              href={RESORT_INFO.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-amber-400 transition-colors"
            >
              Robertganj Rd, Belahra Mod, Mirzapur - 231001
            </a>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <a href={`tel:${RESORT_INFO.phones[0]}`} className="hover:text-amber-400 transition-colors tabular-nums">
              Front Desk: {RESORT_INFO.phones[0]}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
