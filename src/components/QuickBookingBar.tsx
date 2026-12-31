import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Users, Tag, ArrowRight, ShieldCheck } from "lucide-react";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { getDefaultDates } from "../data/resortData";

export function QuickBookingBar() {
  const navigate = useNavigate();
  const { t, lang, formatPrice } = useLanguage();
  const {
    checkIn,
    checkOut,
    nights,
    adults,
    children,
    promoCode,
    pricing,
    setCheckIn,
    setCheckOut,
    setAdults,
    setChildren,
    setPromoCode,
  } = useBooking();

  const { today } = getDefaultDates();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/rezervasyon");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-6xl mx-auto"
    >
      <form
        onSubmit={handleSubmit}
        aria-label={t.quickBar.ariaLabel}
        className="glass-obsidian rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl shadow-black/40 overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
          {/* Check-in */}
          <div className="lg:col-span-3 min-w-0">
            <label
              htmlFor="hero-checkin"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4AE6A] mb-1.5 px-1"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              {t.quickBar.checkIn}
            </label>
            <input
              id="hero-checkin"
              name="checkIn"
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="block w-full max-w-full min-w-0 box-border h-12 px-3.5 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-medium focus:bg-white/15 transition-colors [color-scheme:dark]"
              required
            />
          </div>

          {/* Check-out */}
          <div className="lg:col-span-3 min-w-0">
            <label
              htmlFor="hero-checkout"
              className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4AE6A] mb-1.5 px-1"
            >
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                {t.quickBar.checkOut}
              </span>
              <span className="text-white/70 normal-case tracking-normal">
                {nights} {t.quickBar.nights}
              </span>
            </label>
            <input
              id="hero-checkout"
              name="checkOut"
              type="date"
              min={checkIn}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="block w-full max-w-full min-w-0 box-border h-12 px-3.5 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-medium focus:bg-white/15 transition-colors [color-scheme:dark]"
              required
            />
          </div>

          {/* Guests */}
          <div className="lg:col-span-2 min-w-0">
            <label
              htmlFor="hero-guests"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4AE6A] mb-1.5 px-1"
            >
              <Users className="w-3.5 h-3.5 shrink-0" />
              {t.quickBar.guests}
            </label>
            <select
              id="hero-guests"
              name="guests"
              value={`${adults}-${children}`}
              onChange={(e) => {
                const [a, c] = e.target.value.split("-").map(Number);
                setAdults(a);
                setChildren(c);
              }}
              className="block w-full max-w-full min-w-0 box-border h-12 px-3.5 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-medium focus:bg-[#1E1B18] transition-colors"
            >
              {(Object.entries(t.quickBar.guestOptions) as [string, string][]).map(([val, label]) => (
                <option key={val} value={val} className="bg-[#141210] text-white">
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Promo Code */}
          <div className="lg:col-span-2 min-w-0">
            <label
              htmlFor="hero-promo"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4AE6A] mb-1.5 px-1"
            >
              <Tag className="w-3.5 h-3.5 shrink-0" />
              {t.quickBar.promo}
            </label>
            <input
              id="hero-promo"
              name="promo"
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="DIREKT18"
              autoCorrect="off"
              autoCapitalize="characters"
              spellCheck={false}
              className="block w-full max-w-full min-w-0 box-border h-12 px-3.5 rounded-xl bg-white/10 border border-[#B88A44]/50 text-[#F4D9A0] text-sm font-semibold tracking-wider uppercase"
            />
          </div>

          {/* CTA */}
          <div className="lg:col-span-2 min-w-0">
            <motion.button
              type="submit"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full h-12 px-5 rounded-xl bg-[#B88A44] hover:bg-[#C99B52] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#B88A44]/30 transition-colors cursor-pointer"
            >
              {t.quickBar.cta}
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Live Savings Footer Whisper */}
        <div className="mt-3.5 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-white/80 px-1">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#6EE7B7] shrink-0" />
            <span>
              <strong className="text-white">{t.quickBar.whisperStrong}</strong>{" "}
              {lang === "tr" ? (
                <>
                  {t.quickBar.whisperBefore} {nights} {t.quickBar.whisperMid}{" "}
                  <strong className="text-[#6EE7B7] tabular-nums">{formatPrice(pricing.totalSaved)}</strong>{" "}
                  {t.quickBar.whisperAfter}
                </>
              ) : (
                <>
                  {t.quickBar.whisperBefore}{" "}
                  <strong className="text-[#6EE7B7] tabular-nums">{formatPrice(pricing.totalSaved)}</strong>{" "}
                  {t.quickBar.whisperMid} {nights}
                  {t.quickBar.whisperAfter}
                </>
              )}
            </span>
          </span>
          <span className="text-white/65">{t.quickBar.whisperRight}</span>
        </div>
      </form>
    </motion.div>
  );
}
