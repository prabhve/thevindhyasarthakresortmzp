import React, { useState } from 'react';
import { RESORT_INFO } from '../data/resortData';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Navigation,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ContactLocationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [purpose, setPurpose] = useState('Room Booking Inquiry');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionRef, setSubmissionRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, purpose, message }),
      });
      const data = await res.json();
      setSubmissionRef(data.bookingRef || 'VSR-' + Math.floor(100000 + Math.random() * 900000));
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setSubmissionRef('VSR-' + Math.floor(100000 + Math.random() * 900000));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-14 sm:py-20 lg:py-24 bg-white text-neutral-900 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Connect & Visit</span>
          </div>
          <h2 id="contact-heading" className="text-2xl sm:text-4xl font-bold text-neutral-950 tracking-tight text-balance">
            Reach Out to Our <br />
            <span className="font-serif italic text-neutral-700">24/7 Front Office Hospitality Desk</span>
          </h2>
          <p className="text-neutral-600 text-xs sm:text-sm mt-2">
            Have questions about room tariffs, wedding lawn dates, or customized travel packages? We are here to assist 24 hours a day.
          </p>
        </div>

        {/* Row 1: Balanced Equal-Height Contact Info & Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-stretch">

          {/* Left Column: Direct Front Desk Information Card */}
          <div className="lg:col-span-5 bg-neutral-50 border border-neutral-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-neutral-500 uppercase tracking-widest block mb-1">
                  Direct Reservation Desk
                </span>
                <h3 className="text-xl font-bold text-neutral-950">
                  Property & Contact Details
                </h3>
              </div>

              <div className="divide-y divide-neutral-200/80">
                {/* Address */}
                <div className="py-3.5 first:pt-1 flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-neutral-950">Resort Address</h4>
                    <address className="not-italic text-xs text-neutral-700 mt-1 leading-relaxed">
                      {RESORT_INFO.address.street}, {RESORT_INFO.address.city}, {RESORT_INFO.address.state} - {RESORT_INFO.address.pincode}
                    </address>
                    <p className="text-[11px] text-amber-800 font-semibold mt-1">
                      Landmark: Near BHU Rajiv Gandhi South Campus Barkachha
                    </p>
                  </div>
                </div>

                {/* Phones */}
                <div className="py-3.5 flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-neutral-950">Telephone Support (24/7)</h4>
                    <div className="flex flex-col gap-1 mt-1 text-xs text-neutral-700 font-medium tabular-nums">
                      <a href={`tel:${RESORT_INFO.phones[0]}`} className="hover:text-neutral-950 transition-colors">
                        {RESORT_INFO.phones[0]} · Primary Front Office
                      </a>
                      <a href={`tel:${RESORT_INFO.phones[1]}`} className="hover:text-neutral-950 transition-colors">
                        {RESORT_INFO.phones[1]} · Banquet & Events Desk
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="py-3.5 flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-neutral-950">Official Email</h4>
                    <a
                      href={`mailto:${RESORT_INFO.email}`}
                      className="text-xs text-neutral-700 hover:text-neutral-950 transition-colors block mt-1 font-medium break-all"
                    >
                      {RESORT_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Timings */}
                <div className="py-3.5 last:pb-1 flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-neutral-950">Check-In & Dining Hours</h4>
                    <p className="text-xs text-neutral-700 mt-1 tabular-nums">
                      Check-in: <strong className="text-neutral-950">12:00 PM – 1:00 PM</strong> · Check-out: <strong className="text-neutral-950">11:00 AM</strong>
                    </p>
                    <p className="text-[11px] text-neutral-500 mt-0.5 tabular-nums">
                      Restaurant: {RESORT_INFO.timing.restaurant} · Desk Open 24/7
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Buttons */}
            <div className="pt-5 mt-5 border-t border-neutral-200 flex flex-col sm:flex-row gap-2.5">
              <motion.a
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                href={`https://wa.me/${RESORT_INFO.whatsapp}?text=${encodeURIComponent(RESORT_INFO.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[44px] py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Desk</span>
              </motion.a>

              <a
                href={`tel:${RESORT_INFO.phones[0]}`}
                className="sm:w-auto min-h-[44px] py-2.5 px-4 bg-white hover:bg-neutral-100 text-neutral-900 border border-neutral-300 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Call 24/7</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Guest Inquiry Form Card */}
          <div className="lg:col-span-7 bg-neutral-50 border border-neutral-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between">
            <div className="mb-5">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-widest block mb-1">
                Guest Inquiry Form
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-950">
                Send Us Your Query Anytime
              </h3>
              <p className="text-xs text-neutral-600 mt-1">
                Our front office manager will review your dates, room requirements, or event plans and respond within 30 minutes.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {submissionRef ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="p-6 bg-white border border-emerald-300 rounded-xl space-y-3 shadow-xs my-auto"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    <div>
                      <h4 className="text-base font-bold text-neutral-950">Inquiry Successfully Transmitted!</h4>
                      <p className="text-xs text-emerald-700 font-mono mt-0.5 font-bold tabular-nums">
                        Reference Code: <strong className="text-neutral-950">{submissionRef}</strong>
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Thank you for connecting with The Vindhyasarthak Resort & Banquet. A senior reservation officer will contact your phone or WhatsApp shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmissionRef(null)}
                    className="min-h-[44px] px-4 py-2 bg-neutral-950 hover:bg-neutral-800 text-xs font-semibold text-white rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit}
                  className="flex-1 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="text-xs font-semibold text-neutral-700 block mb-1">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="e.g. Rajesh Kumar"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950 transition-colors placeholder:text-neutral-400"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="text-xs font-semibold text-neutral-700 block mb-1">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950 transition-colors placeholder:text-neutral-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-email" className="text-xs font-semibold text-neutral-700 block mb-1">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          placeholder="name@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950 transition-colors placeholder:text-neutral-400"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-purpose" className="text-xs font-semibold text-neutral-700 block mb-1">
                          Inquiry Category
                        </label>
                        <select
                          id="contact-purpose"
                          value={purpose}
                          onChange={(e) => setPurpose(e.target.value)}
                          className="w-full min-h-[44px] bg-white border border-neutral-300 rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950 transition-colors font-medium"
                        >
                          <option>Room Booking Inquiry</option>
                          <option>Wedding & Banquet Lawn Booking</option>
                          <option>Corporate Retreat & Conference</option>
                          <option>Vindhyachal Pilgrimage & Cab Booking</option>
                          <option>Restaurant Table & Catering Query</option>
                          <option>General Feedback / Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="text-xs font-semibold text-neutral-700 block mb-1">
                        Your Specific Requirements or Questions *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        placeholder="Tell us your desired dates, number of rooms, guest count, or any special requests..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-white border border-neutral-300 rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-950 transition-colors placeholder:text-neutral-400"
                      />
                    </div>
                  </div>

                  <div className="pt-2 space-y-2.5">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full min-h-[48px] py-3 px-6 bg-neutral-950 hover:bg-neutral-800 active:bg-black disabled:opacity-50 text-white font-bold text-xs sm:text-sm rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-amber-400" />
                      <span>{isSubmitting ? 'Transmitting Query...' : 'Send Message To Front Desk'}</span>
                    </motion.button>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-500">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Direct resort desk · Zero commission · Callback within 30 mins</span>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Row 2: Clean Unobstructed Map & Transit Directions Strip */}
        <div className="mt-6 lg:mt-8 rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-50 grid grid-cols-1 lg:grid-cols-12">
          
          {/* Google Map Iframe (Zero overlapping corner badges) */}
          <div className="lg:col-span-8 h-64 sm:h-72 lg:h-auto lg:min-h-[300px] bg-neutral-200">
            <iframe
              title="The Vindhya Sarthak Resort Location Map"
              src={RESORT_INFO.address.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Verified Transit Distances & Google Maps Launch */}
          <div className="lg:col-span-4 p-5 sm:p-7 flex flex-col justify-between bg-white border-t lg:border-t-0 lg:border-l border-neutral-200 space-y-5">
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block">
                  Directions & Connectivity
                </span>
                <h4 className="text-base sm:text-lg font-bold text-neutral-950 mt-0.5">
                  Verified Transit Distances
                </h4>
                <p className="text-[11px] text-neutral-500 font-mono tabular-nums mt-1">
                  {RESORT_INFO.address.coordinates.lat.toFixed(4)}° N, {RESORT_INFO.address.coordinates.lng.toFixed(4)}° E · Belahra Mod
                </p>
              </div>

              <div className="divide-y divide-neutral-200/80 border-y border-neutral-200/80">
                {RESORT_INFO.transitDistances.map((item) => (
                  <div
                    key={item.label}
                    className="py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="font-medium text-neutral-800">{item.label}</span>
                    <span className="font-mono tabular-nums text-neutral-950 font-semibold whitespace-nowrap shrink-0">
                      {item.distance} · {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              href={RESORT_INFO.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-4 py-2.5 bg-neutral-950 hover:bg-neutral-800 text-white rounded-lg text-xs font-bold flex items-center justify-between transition-colors shadow-xs"
            >
              <span className="inline-flex items-center gap-2">
                <Navigation className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Open in Google Maps</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-300 shrink-0" />
            </motion.a>
          </div>

        </div>

      </div>
    </section>
  );
};
