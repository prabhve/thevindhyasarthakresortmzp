import React, { useState, useEffect } from 'react';
import { ROOMS, RESORT_INFO, Room } from '../data/resortData';
import { X, CheckCircle2, MessageCircle, Printer, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRoomId?: string;
  initialDates?: { checkIn: string; checkOut: string; guests: number };
  currency: 'INR' | 'USD';
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialRoomId = 'deluxe',
  initialDates,
  currency,
}) => {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [selectedRoomId, setSelectedRoomId] = useState<string>(initialRoomId);
  const [checkIn, setCheckIn] = useState<string>(initialDates?.checkIn || today);
  const [checkOut, setCheckOut] = useState<string>(initialDates?.checkOut || tomorrow);
  const [adults, setAdults] = useState<number>(initialDates?.guests || 2);
  const [children, setChildren] = useState<number>(0);
  const [roomsCount, setRoomsCount] = useState<number>(1);
  const [guestName, setGuestName] = useState<string>('');
  const [guestPhone, setGuestPhone] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');

  // Add-ons
  const [addonPickup, setAddonPickup] = useState(false);
  const [addonDinner, setAddonDinner] = useState(false);
  const [addonTour, setAddonTour] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState<string | null>(null);

  // Sync incoming props whenever the modal opens (fixes stale state across room/hero clicks)
  useEffect(() => {
    if (!isOpen) return;
    setSelectedRoomId(initialRoomId || 'deluxe');
    if (initialDates?.checkIn) setCheckIn(initialDates.checkIn);
    if (initialDates?.checkOut) setCheckOut(initialDates.checkOut);
    if (typeof initialDates?.guests === 'number') setAdults(initialDates.guests);
    setBookingConfirmed(null);
    setIsSubmitting(false);
  }, [isOpen, initialRoomId, initialDates]);

  // Escape key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const currentRoom: Room = ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0];

  // Calculate nights
  const dIn = new Date(checkIn);
  const dOut = new Date(checkOut);
  const diffTime = Math.max(1, Math.round((dOut.getTime() - dIn.getTime()) / (1000 * 60 * 60 * 24)));
  const nights = isNaN(diffTime) || diffTime < 1 ? 1 : diffTime;

  // Rate calculation
  const baseRate = currency === 'INR' ? currentRoom.priceINR : currentRoom.priceUSD;
  const roomSubtotal = baseRate * nights * roomsCount;

  // Add-on costs
  const pickupPrice = currency === 'INR' ? 1499 : 18;
  const dinnerPrice = currency === 'INR' ? 999 : 12;
  const tourPrice = currency === 'INR' ? 2499 : 30;

  let addonsTotal = 0;
  if (addonPickup) addonsTotal += pickupPrice;
  if (addonDinner) addonsTotal += dinnerPrice;
  if (addonTour) addonsTotal += tourPrice;

  const gstTax = Math.round(roomSubtotal * 0.12);
  const grandTotal = roomSubtotal + addonsTotal + gstTax;

  const currencySymbol = currency === 'INR' ? '₹' : '$';

  const handleCheckInChange = (val: string) => {
    setCheckIn(val);
    if (val >= checkOut) {
      const nextDay = new Date(new Date(val).getTime() + 86400000).toISOString().split('T')[0];
      setCheckOut(nextDay);
    }
  };

  const generateWhatsAppMessage = () => {
    return `*BOOKING RESERVATION REQUEST - THE VINDHYASARTHAK RESORT*
----------------------------------------
• *Guest Name:* ${guestName || 'Valued Guest'}
• *Phone:* ${guestPhone || 'Not provided'}
• *Room Category:* ${currentRoom.name} (${roomsCount} Room${roomsCount > 1 ? 's' : ''})
• *Check-In:* ${checkIn} (12:00 PM)
• *Check-Out:* ${checkOut} (11:00 AM)
• *Duration:* ${nights} Night${nights > 1 ? 's' : ''}
• *Guests:* ${adults} Adults, ${children} Children
• *Estimated Total:* ${currencySymbol}${grandTotal.toLocaleString('en-IN')} (incl. taxes & add-ons)
${addonPickup ? '• + Railway Station / Airport Cab Transfer\n' : ''}${addonDinner ? '• + Special Candlelight Dinner Setup\n' : ''}${addonTour ? '• + Full-Day Vindhyachal Temple & Waterfalls Cab\n' : ''}${specialRequests ? `• *Special Notes:* ${specialRequests}\n` : ''}
Please confirm room availability and payment instructions.`;
  };

  const whatsappReserveHref = `https://wa.me/${RESORT_INFO.whatsapp}?text=${encodeURIComponent(generateWhatsAppMessage())}`;

  const handleDirectSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const ref = 'VSR-' + Math.floor(100000 + Math.random() * 900000);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: guestName,
          phone: guestPhone,
          email: guestEmail,
          purpose: `Room Booking: ${currentRoom.name}`,
          message: generateWhatsAppMessage(),
        }),
      });
      const data = await res.json();
      setBookingConfirmed(data.bookingRef || ref);
    } catch {
      setBookingConfirmed(ref);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="booking-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            key="booking-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.32, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto bg-white text-neutral-900 border border-neutral-200 rounded-2xl shadow-2xl p-4 sm:p-8"
          >

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 min-h-[44px] min-w-[44px] flex items-center justify-center text-neutral-500 hover:text-neutral-950 bg-neutral-100 hover:bg-neutral-200 rounded-full border border-neutral-200 transition-colors z-20 cursor-pointer"
              aria-label="Close booking modal"
            >
              <X className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              {bookingConfirmed ? (
                <motion.div
                  key="voucher"
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: LUXURY_EASE }}
                  className="py-8 space-y-6 text-center max-w-xl mx-auto"
                >
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-widest text-emerald-700 font-bold block">
                      Reservation Request Acknowledged
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-neutral-950">
                      Booking Voucher Generated!
                    </h3>
                    <p className="text-sm text-neutral-600">
                      Reservation Reference: <strong className="text-neutral-950 font-mono text-base tabular-nums">{bookingConfirmed}</strong>
                    </p>
                  </div>

                  <div className="p-5 bg-neutral-50 border border-neutral-200 rounded-xl text-left space-y-2 text-xs text-neutral-700">
                    <div className="flex justify-between border-b border-neutral-200 pb-2">
                      <span>Room Selected:</span>
                      <strong className="text-neutral-950">{currentRoom.name} ({roomsCount} Room{roomsCount > 1 ? 's' : ''})</strong>
                    </div>
                    <div className="flex justify-between border-b border-neutral-200 pb-2">
                      <span>Dates:</span>
                      <span className="text-neutral-950 tabular-nums">{checkIn} to {checkOut} ({nights} Night{nights > 1 ? 's' : ''})</span>
                    </div>
                    <div className="flex justify-between border-b border-neutral-200 pb-2">
                      <span>Guests:</span>
                      <span className="text-neutral-950 tabular-nums">{adults} Adults, {children} Children</span>
                    </div>
                    <div className="flex justify-between pt-1 font-semibold text-sm">
                      <span>Grand Total (Est):</span>
                      <span className="text-neutral-950 font-mono font-bold tabular-nums">{currencySymbol}{grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={whatsappReserveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-[44px] px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send To Front Desk on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="w-full sm:w-auto min-h-[44px] px-5 py-3 bg-white hover:bg-neutral-100 border border-neutral-300 text-neutral-800 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <Printer className="w-4 h-4 text-neutral-700" />
                      <span>Print Voucher</span>
                    </button>

                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full sm:w-auto min-h-[44px] px-5 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-lg text-xs sm:text-sm font-medium cursor-pointer transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleDirectSubmission}
                  className="space-y-6"
                >

                  {/* Header */}
                  <div className="pr-8">
                    <span className="text-xs font-semibold text-neutral-500 uppercase tracking-widest block mb-1">
                      Direct Reservation Portal
                    </span>
                    <h2 id="booking-modal-title" className="text-2xl sm:text-3xl font-bold text-neutral-950">
                      Book Your Stay at Vindhyasarthak
                    </h2>
                    <p className="text-xs text-neutral-600 mt-1">
                      Best Rate Guaranteed · Complimentary Breakfast Included · Zero Cancellation Fee up to 24h prior
                    </p>
                  </div>

                  {/* Room Selection Cards */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-800 uppercase tracking-wider block">
                      Select Accommodation Category
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {ROOMS.map((r) => {
                        const isSelected = r.id === selectedRoomId;
                        const price = currency === 'INR' ? `₹${r.priceINR.toLocaleString('en-IN')}` : `$${r.priceUSD}`;
                        return (
                          <button
                            type="button"
                            key={r.id}
                            onClick={() => setSelectedRoomId(r.id)}
                            className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                              isSelected
                                ? 'bg-neutral-50 border-neutral-950 ring-2 ring-neutral-950/15'
                                : 'bg-white border-neutral-200 hover:border-neutral-300'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <img src={r.image} alt={r.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                              <div>
                                <h4 className="text-xs sm:text-sm font-bold text-neutral-950 leading-tight">{r.name}</h4>
                                <span className="text-[11px] text-neutral-500 block tabular-nums">{r.sizeSqFt} sq ft</span>
                              </div>
                            </div>
                            <div className="mt-3 pt-2 border-t border-neutral-200 flex items-center justify-between w-full">
                              <span className="text-xs font-mono font-bold text-neutral-950 tabular-nums">{price}/nt</span>
                              <span className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-amber-800' : 'text-neutral-400'}`}>
                                {isSelected ? '✓ Selected' : 'Select'}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dates & Occupancy Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 p-3.5 sm:p-4 bg-neutral-50 border border-neutral-200 rounded-xl">
                    <div>
                      <label htmlFor="modal-checkin" className="text-xs text-neutral-700 font-semibold block mb-1">Check-In</label>
                      <input
                        id="modal-checkin"
                        type="date"
                        value={checkIn}
                        min={today}
                        onChange={(e) => handleCheckInChange(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3 py-2 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950 tabular-nums"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="modal-checkout" className="text-xs text-neutral-700 font-semibold block mb-1">Check-Out</label>
                      <input
                        id="modal-checkout"
                        type="date"
                        value={checkOut}
                        min={checkIn || today}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3 py-2 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950 tabular-nums"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="modal-rooms" className="text-xs text-neutral-700 font-semibold block mb-1">Rooms Count</label>
                      <select
                        id="modal-rooms"
                        value={roomsCount}
                        onChange={(e) => setRoomsCount(Number(e.target.value))}
                        className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3 py-2 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950"
                      >
                        <option value={1}>1 Room</option>
                        <option value={2}>2 Rooms</option>
                        <option value={3}>3 Rooms</option>
                        <option value={4}>4+ Rooms</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-neutral-700 font-semibold block mb-1">Guests (Adults / Kids)</label>
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          aria-label="Adults"
                          value={adults}
                          onChange={(e) => setAdults(Number(e.target.value))}
                          className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-2 py-2 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950"
                        >
                          <option value={1}>1 Adult</option>
                          <option value={2}>2 Adults</option>
                          <option value={3}>3 Adults</option>
                          <option value={4}>4 Adults</option>
                          <option value={6}>6+ Adults</option>
                        </select>
                        <select
                          aria-label="Children"
                          value={children}
                          onChange={(e) => setChildren(Number(e.target.value))}
                          className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-2 py-2 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950"
                        >
                          <option value={0}>0 Kids</option>
                          <option value={1}>1 Kid</option>
                          <option value={2}>2 Kids</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Optional Curated Add-ons */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-neutral-800 uppercase tracking-wider block">
                      Enhance Your Experience (Optional)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                      <label className={`min-h-[48px] p-3 rounded-lg border flex items-center justify-between cursor-pointer transition-colors ${
                        addonPickup ? 'bg-amber-50 border-amber-300' : 'bg-white border-neutral-200 hover:border-neutral-300'
                      }`}>
                        <div className="text-xs pr-2">
                          <span className="font-bold text-neutral-950 block">Station / Airport Cab</span>
                          <span className="text-neutral-500 text-[11px]">Mirzapur / Varanasi pickup</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={addonPickup}
                          onChange={(e) => setAddonPickup(e.target.checked)}
                          className="w-4 h-4 accent-neutral-950 shrink-0"
                        />
                      </label>

                      <label className={`min-h-[48px] p-3 rounded-lg border flex items-center justify-between cursor-pointer transition-colors ${
                        addonDinner ? 'bg-amber-50 border-amber-300' : 'bg-white border-neutral-200 hover:border-neutral-300'
                      }`}>
                        <div className="text-xs pr-2">
                          <span className="font-bold text-neutral-950 block">Candlelight Dinner</span>
                          <span className="text-neutral-500 text-[11px]">Poolside 4-course meal</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={addonDinner}
                          onChange={(e) => setAddonDinner(e.target.checked)}
                          className="w-4 h-4 accent-neutral-950 shrink-0"
                        />
                      </label>

                      <label className={`min-h-[48px] p-3 rounded-lg border flex items-center justify-between cursor-pointer transition-colors ${
                        addonTour ? 'bg-amber-50 border-amber-300' : 'bg-white border-neutral-200 hover:border-neutral-300'
                      }`}>
                        <div className="text-xs pr-2">
                          <span className="font-bold text-neutral-950 block">Vindhyachal & Falls Tour</span>
                          <span className="text-neutral-500 text-[11px]">Chauffeur car for day</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={addonTour}
                          onChange={(e) => setAddonTour(e.target.checked)}
                          className="w-4 h-4 accent-neutral-950 shrink-0"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Guest Primary Coordinates */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    <div>
                      <label htmlFor="modal-guest-name" className="text-xs font-semibold text-neutral-700 block mb-1">Guest Full Name *</label>
                      <input
                        id="modal-guest-name"
                        type="text"
                        required
                        placeholder="e.g. Suman Sharma"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3 py-2 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950"
                      />
                    </div>

                    <div>
                      <label htmlFor="modal-guest-phone" className="text-xs font-semibold text-neutral-700 block mb-1">WhatsApp / Mobile *</label>
                      <input
                        id="modal-guest-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3 py-2 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950"
                      />
                    </div>

                    <div>
                      <label htmlFor="modal-guest-email" className="text-xs font-semibold text-neutral-700 block mb-1">Email Address</label>
                      <input
                        id="modal-guest-email"
                        type="email"
                        placeholder="suman@example.com"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3 py-2 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950"
                      />
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label htmlFor="modal-special-requests" className="text-xs font-semibold text-neutral-700 block mb-1">
                      Special Requests (Optional)
                    </label>
                    <input
                      id="modal-special-requests"
                      type="text"
                      placeholder="Early check-in, extra bed, Jain/pure veg meal preferences, or BHU conference dates..."
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3 py-2 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950"
                    />
                  </div>

                  {/* Price Breakdown & CTAs */}
                  <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl space-y-3">
                    <div className="flex items-center justify-between text-xs text-neutral-700">
                      <span>{currentRoom.name} × {nights} Night{nights > 1 ? 's' : ''} ({roomsCount} room{roomsCount > 1 ? 's' : ''}):</span>
                      <span className="font-mono text-neutral-950 font-semibold tabular-nums">{currencySymbol}{roomSubtotal.toLocaleString('en-IN')}</span>
                    </div>
                    {addonsTotal > 0 && (
                      <div className="flex items-center justify-between text-xs text-neutral-700">
                        <span>Selected Experience Add-ons:</span>
                        <span className="font-mono text-neutral-950 font-semibold tabular-nums">{currencySymbol}{addonsTotal.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-xs text-neutral-500">
                      <span>Taxes & GST (12%):</span>
                      <span className="font-mono text-neutral-700 tabular-nums">{currencySymbol}{gstTax.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="pt-2 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
                      <div>
                        <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">Estimated Total</span>
                        <span className="text-2xl font-bold text-neutral-950 font-mono tabular-nums">
                          {currencySymbol}{grandTotal.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                        <a
                          href={whatsappReserveHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto justify-center px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer min-h-[44px] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Instant WhatsApp Reserve</span>
                        </a>

                        <motion.button
                          type="submit"
                          disabled={isSubmitting}
                          whileHover={{ scale: 1.015 }}
                          whileTap={{ scale: 0.985 }}
                          className="w-full sm:w-auto justify-center px-5 py-2.5 bg-neutral-950 hover:bg-neutral-800 disabled:opacity-50 text-white font-bold text-xs sm:text-sm rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer min-h-[44px] transition-colors"
                        >
                          <span>{isSubmitting ? 'Generating Voucher...' : 'Confirm Request'}</span>
                          <ArrowRight className="w-4 h-4 text-amber-400" />
                        </motion.button>
                      </div>
                    </div>
                  </div>

                </motion.form>
              )}
            </AnimatePresence>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
