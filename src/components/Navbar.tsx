import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RESORT_INFO } from '../data/resortData';
import { Phone, MessageCircle, Menu, X, Calendar, MapPin } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (roomId?: string) => void;
  currency: 'INR' | 'USD';
  onToggleCurrency: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  currency,
  onToggleCurrency,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Suites & Rooms', href: '#rooms' },
    { label: 'Weddings & Banquets', href: '#banquets' },
    { label: 'Dining', href: '#dining' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Sightseeing', href: '#sightseeing' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Micro Announcement Bar */}
      <div className="bg-neutral-950 border-b border-neutral-800 text-xs text-neutral-300 py-1.5 sm:py-2 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap min-w-0">
            <a
              href={RESORT_INFO.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-neutral-200 hover:text-amber-400 transition-colors text-[11px] sm:text-xs min-w-0"
              title="View on Google Maps"
            >
              <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
              <span className="truncate">Mirzapur · Near BHU South Campus Barkachha</span>
            </a>
            <span className="hidden sm:inline text-neutral-700" aria-hidden="true">·</span>
            <a
              href={`tel:${RESORT_INFO.phones[0]}`}
              className="hidden sm:inline-flex items-center gap-1 text-neutral-300 hover:text-white transition-colors shrink-0"
            >
              <Phone className="w-3 h-3 text-amber-400" />
              <span>{RESORT_INFO.phones[0]}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onToggleCurrency}
              className="text-[11px] text-neutral-300 hover:text-amber-400 font-mono transition-colors cursor-pointer py-0.5 px-2 rounded bg-neutral-900 border border-neutral-800 hover:border-neutral-700 whitespace-nowrap"
              title="Switch INR / USD"
            >
              <span className="text-neutral-400">Currency: </span>
              <span className="text-amber-400 font-bold">{currency}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md shadow-neutral-900/5 border-b border-neutral-200 py-2 sm:py-2.5'
            : 'bg-white border-b border-neutral-200/90 py-2 sm:py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            
            {/* Zone 1: Pure Brand Logo */}
            <a
              href="#"
              className="flex items-center shrink-0 group focus:outline-none py-0.5"
              aria-label="The Vindhyasarthak Resort Home"
            >
              <img
                src={RESORT_INFO.media.logo}
                alt="The Vindhyasarthak Resort Hotel & Banquet"
                className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </a>

            {/* Zone 2: Navigation Links */}
            <nav className="hidden xl:flex items-center gap-6 2xl:gap-8 text-sm font-medium text-neutral-700">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-neutral-950 transition-colors whitespace-nowrap py-1 relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-950 transition-all duration-300 ease-out group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Zone 3: Primary Actions */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a
                href={`https://wa.me/${RESORT_INFO.whatsapp}?text=${encodeURIComponent(RESORT_INFO.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                title="Direct WhatsApp Reservation"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp</span>
              </a>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 active:bg-black rounded-lg shadow-sm transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] sm:min-h-[42px]"
              >
                <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Book Stay</span>
              </motion.button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-neutral-700 hover:text-neutral-950 bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 rounded-lg focus:outline-none cursor-pointer transition-colors"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Animated Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="xl:hidden bg-white border-b border-neutral-200 overflow-y-auto max-h-[calc(100dvh-4rem)] shadow-xl"
            >
              <div className="px-4 pt-3 pb-6 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100 text-xs">
                  <span className="text-neutral-500 font-medium">Front Desk 24/7 Available</span>
                  <button
                    onClick={onToggleCurrency}
                    className="min-h-[36px] px-3 bg-neutral-100 hover:bg-neutral-200 rounded-lg text-neutral-800 text-center font-mono font-medium transition-colors cursor-pointer"
                  >
                    Currency: <span className="text-neutral-950 font-bold">{currency}</span>
                  </button>
                </div>

                <div className="flex flex-col space-y-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 min-h-[44px] flex items-center rounded-lg text-sm font-semibold text-neutral-800 hover:bg-neutral-100 hover:text-neutral-950 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                <div className="pt-3 border-t border-neutral-100 flex flex-col gap-2.5">
                  <a
                    href={`tel:${RESORT_INFO.phones[0]}`}
                    className="flex items-center justify-center gap-2 w-full min-h-[44px] py-2.5 px-4 rounded-lg text-sm font-medium bg-neutral-100 text-neutral-900 border border-neutral-200 hover:bg-neutral-200"
                  >
                    <Phone className="w-4 h-4 text-amber-600" />
                    <span>Call {RESORT_INFO.phones[0]}</span>
                  </a>

                  <a
                    href={`https://wa.me/${RESORT_INFO.whatsapp}?text=${encodeURIComponent(RESORT_INFO.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full min-h-[44px] py-2.5 px-4 rounded-lg text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Instant WhatsApp Booking</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
