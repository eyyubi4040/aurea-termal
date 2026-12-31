import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Check,
  Calendar,
  Users,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Building2,
  Landmark,
  CheckCircle2,
  Printer,
  MessageCircle,
  Lock,
  Tag,
} from "lucide-react";
import { MEDIA, getDefaultDates } from "../data/resortData";
import { useBooking, type ConfirmedReservation, type PaymentMethod } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";

export function BookingPage() {
  const {
    checkIn,
    checkOut,
    nights,
    adults,
    children,
    selectedSuiteId,
    boardPlanId,
    selectedAddOnIds,
    promoCode,
    promoApplied,
    paymentMethod,
    guest,
    pricing,
    setCheckIn,
    setCheckOut,
    setAdults,
    setChildren,
    setSelectedSuiteId,
    setBoardPlanId,
    toggleAddOn,
    setPromoCode,
    setPaymentMethod,
    updateGuest,
    confirmReservation,
  } = useBooking();

  const { t, suites, boardPlans, addOns, formatPrice } = useLanguage();
  const localizedSelectedSuite = suites.find((s) => s.id === selectedSuiteId) ?? suites[0];
  const localizedBoardPlan = boardPlans.find((b) => b.id === boardPlanId) ?? boardPlans[0];

  const { today } = getDefaultDates();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [confirmed, setConfirmed] = useState<ConfirmedReservation | null>(null);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const stepHeadingRef = useRef<HTMLHeadingElement>(null);

  const moveStep = (next: 1 | 2 | 3) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => stepHeadingRef.current?.focus(), 100);
  };

  const validateGuestField = (field: string, value: string): string => {
    if (field === "fullName" && value.trim().length < 3) return t.booking.errName;
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return t.booking.errEmail;
    if (field === "phone" && value.replace(/\D/g, "").length < 10) return t.booking.errPhone;
    return "";
  };

  const handleFieldBlur = (field: "fullName" | "email" | "phone") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateGuestField(field, guest[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleFieldChange = (field: "fullName" | "email" | "phone", value: string) => {
    updateGuest({ [field]: value });
    if (errors[field]) {
      const err = validateGuestField(field, value);
      if (!err) setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {
      fullName: validateGuestField("fullName", guest.fullName),
      email: validateGuestField("email", guest.email),
      phone: validateGuestField("phone", guest.phone),
    };
    setTouched({ fullName: true, email: true, phone: true });
    setErrors(newErrors);

    const firstInvalidKey = (["fullName", "email", "phone"] as const).find((k) => newErrors[k]);
    if (firstInvalidKey) {
      document.getElementById(`guest-${firstInvalidKey}`)?.focus();
      return;
    }
    moveStep(3);
  };

  const handleFinalConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const record = confirmReservation();
      setConfirmed(record);
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 550);
  };

  if (confirmed) {
    const confirmedLocalizedSuite = suites.find((s) => s.id === confirmed.suiteId)?.name ?? confirmed.suiteName;
    return (
      <div className="pt-32 pb-24 bg-[#F6F3ED] min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl bg-white border border-[#171513]/10 shadow-xl overflow-hidden"
          >
            <div className="bg-[#141210] text-white p-8 sm:p-10 text-center relative overflow-hidden">
              <div className="mb-5 flex justify-center">
                <Link
                  to="/"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  aria-label="Aurea Termal & Spa Sanctuary — Ana Sayfa"
                  title="Ana Sayfa"
                >
                  <img
                    src={MEDIA.logoLight}
                    alt="Aurea Termal & Spa Sanctuary"
                    className="h-16 sm:h-20 w-auto object-contain hover:opacity-90 transition-opacity"
                  />
                </Link>
              </div>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#1B4D3E] text-[#6EE7B7] mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AE6A]">
                {t.booking.confirmedTag}
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 text-white">
                {t.booking.confirmedWelcome} {confirmed.guest.fullName}
              </h1>
              <p className="text-sm text-[#B8B0A4] mt-3 max-w-lg mx-auto">
                {t.booking.confirmedEmailNote} ({confirmed.guest.email})
              </p>

              <div className="mt-6 inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-3.5 rounded-2xl bg-white/10 border border-white/15">
                <span className="text-xs uppercase tracking-widest text-white/70">
                  {t.booking.pnrLabel}
                </span>
                <span className="font-mono text-2xl font-bold tracking-wider text-[#F3D89F]">
                  {confirmed.pnr}
                </span>
              </div>
            </div>

            <div className="p-8 sm:p-10 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#171513]/8">
                  <span className="text-xs text-[#6D665C] block">{t.booking.chosenSuite}</span>
                  <strong className="text-[#171513] font-semibold mt-0.5 block">
                    {confirmedLocalizedSuite}
                  </strong>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#171513]/8">
                  <span className="text-xs text-[#6D665C] block">{t.booking.stayDates}</span>
                  <strong className="text-[#171513] font-semibold mt-0.5 block">
                    {confirmed.checkIn} → {confirmed.checkOut} ({confirmed.nights} {t.lookup.nights})
                  </strong>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#171513]/8">
                  <span className="text-xs text-[#6D665C] block">{t.booking.boardGuest}</span>
                  <strong className="text-[#171513] font-semibold mt-0.5 block">
                    {localizedBoardPlan.name} • {confirmed.adults} {t.booking.adultUnit}
                    {confirmed.children > 0 ? `, ${confirmed.children} ${t.booking.childUnit}` : ""}
                  </strong>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#171513]/8">
                  <span className="text-xs text-[#6D665C] block">{t.booking.paymentPref}</span>
                  <strong className="text-[#171513] font-semibold mt-0.5 block">
                    {confirmed.paymentMethod === "hotel"
                      ? t.booking.payHotelShort
                      : confirmed.paymentMethod === "eft"
                        ? t.booking.payEftShort
                        : t.booking.payCardShort}
                  </strong>
                </div>
              </div>

              {confirmed.addOnNames.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#171513]/8 text-sm">
                  <span className="text-xs text-[#6D665C] block mb-1.5">{t.booking.addedServices}</span>
                  <ul className="space-y-1 text-[#171513] font-medium">
                    {confirmed.addOnNames.map((n) => (
                      <li key={n} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#1B4D3E]" /> {n}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-6 rounded-2xl bg-[#1B4D3E]/10 border border-[#1B4D3E]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]">
                    {t.booking.gainBannerTitle}
                  </span>
                  <p className="text-sm text-[#2E2A25] mt-1">
                    {t.booking.gainBannerText}{" "}
                    <strong className="text-[#1B4D3E] tabular-nums">
                      {formatPrice(confirmed.totalSaved)}
                    </strong>{" "}
                    (<span className="line-through">{formatPrice(confirmed.otaTotal)}</span>)
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-[#57524A] block">{t.booking.totalAmount}</span>
                  <span className="text-3xl font-bold text-[#171513] tabular-nums">
                    {formatPrice(confirmed.directTotal)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#171513]/10">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="h-12 px-6 rounded-full border border-[#171513]/15 bg-white hover:bg-[#FAF8F4] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  {t.booking.printVoucher}
                </button>
                <a
                  href={`https://wa.me/903860000000?text=${encodeURIComponent(
                    `${t.footer.waPrefill} (PNR: ${confirmed.pnr})`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="h-12 px-6 rounded-full bg-[#1B4D3E] hover:bg-[#153E32] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.booking.whatsappConcierge}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-[#F6F3ED] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Banner & Stepper */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1B4D3E]/10 text-[#1B4D3E] text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.booking.badge}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#171513] mt-3 leading-tight">
              {t.booking.title}
            </h1>
          </div>

          <nav aria-label="Progress" className="w-full lg:w-auto">
            <ol className="flex items-center gap-2 sm:gap-3">
              {t.booking.steps.map((label, idx) => {
                const id = idx + 1;
                const isDone = step > id;
                const isCurrent = step === id;
                return (
                  <li
                    key={label}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`flex-1 sm:flex-none flex items-center gap-2 px-3.5 py-2.5 rounded-full text-xs font-semibold border transition-colors ${isCurrent
                      ? "bg-[#141210] text-white border-[#141210]"
                      : isDone
                        ? "bg-[#1B4D3E]/12 text-[#1B4D3E] border-[#1B4D3E]/30"
                        : "bg-white text-[#6D665C] border-[#171513]/10"
                      }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${isCurrent
                        ? "bg-[#B88A44] text-white"
                        : isDone
                          ? "bg-[#1B4D3E] text-white"
                          : "bg-[#EDE7DC] text-[#57524A]"
                        }`}
                    >
                      {isDone ? <Check className="w-3 h-3" /> : id}
                    </span>
                    <span className="truncate">{label}</span>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT MAIN COLUMN */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-8"
                >
                  {/* Dates & Guests */}
                  <section className="p-6 sm:p-8 rounded-3xl bg-white border border-[#171513]/8 shadow-sm">
                    <h2
                      ref={stepHeadingRef}
                      tabIndex={-1}
                      className="font-display text-2xl sm:text-3xl font-semibold text-[#171513] mb-6 outline-none"
                    >
                      {t.booking.s1DatesTitle}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="min-w-0">
                        <label htmlFor="bk-checkin" className="block text-xs font-semibold text-[#57524A] mb-1.5">
                          {t.booking.checkIn}
                        </label>
                        <input
                          id="bk-checkin"
                          type="date"
                          min={today}
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="block w-full max-w-full min-w-0 box-border h-12 px-3.5 rounded-xl border border-[#171513]/15 bg-[#FAF8F4] text-sm font-medium"
                        />
                      </div>
                      <div className="min-w-0">
                        <label htmlFor="bk-checkout" className="block text-xs font-semibold text-[#57524A] mb-1.5">
                          {t.booking.checkOut} ({nights} {t.lookup.nights})
                        </label>
                        <input
                          id="bk-checkout"
                          type="date"
                          min={checkIn}
                          value={checkOut}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="block w-full max-w-full min-w-0 box-border h-12 px-3.5 rounded-xl border border-[#171513]/15 bg-[#FAF8F4] text-sm font-medium"
                        />
                      </div>
                      <div className="min-w-0">
                        <label htmlFor="bk-adults" className="block text-xs font-semibold text-[#57524A] mb-1.5">
                          {t.booking.adults}
                        </label>
                        <select
                          id="bk-adults"
                          value={adults}
                          onChange={(e) => setAdults(Number(e.target.value))}
                          className="block w-full max-w-full min-w-0 box-border h-12 px-3.5 rounded-xl border border-[#171513]/15 bg-[#FAF8F4] text-sm font-medium"
                        >
                          {[1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>
                              {n} {t.booking.adultUnit}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="min-w-0">
                        <label htmlFor="bk-children" className="block text-xs font-semibold text-[#57524A] mb-1.5">
                          {t.booking.children}
                        </label>
                        <select
                          id="bk-children"
                          value={children}
                          onChange={(e) => setChildren(Number(e.target.value))}
                          className="block w-full max-w-full min-w-0 box-border h-12 px-3.5 rounded-xl border border-[#171513]/15 bg-[#FAF8F4] text-sm font-medium"
                        >
                          {[0, 1, 2].map((n) => (
                            <option key={n} value={n}>
                              {n === 0 ? t.booking.noChildren : `${n} ${t.booking.childUnit}`}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </section>

                  {/* Suite Selection */}
                  <section className="p-6 sm:p-8 rounded-3xl bg-white border border-[#171513]/8 shadow-sm">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171513] mb-5">
                      {t.booking.s1SuitesTitle}
                    </h2>
                    <div className="space-y-4">
                      {suites.map((suite) => {
                        const selected = suite.id === selectedSuiteId;
                        return (
                          <label
                            key={suite.id}
                            className={`block rounded-2xl border-2 p-4 sm:p-5 transition-all cursor-pointer ${selected
                              ? "border-[#B88A44] bg-[#FAF8F4] shadow-md"
                              : "border-[#171513]/8 bg-white hover:border-[#171513]/20"
                              }`}
                          >
                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                              <input
                                type="radio"
                                name="selectedSuite"
                                value={suite.id}
                                checked={selected}
                                onChange={() => setSelectedSuiteId(suite.id)}
                                className="sr-only"
                              />
                              <img
                                src={suite.image}
                                alt={suite.name}
                                loading="lazy"
                                className="w-full sm:w-36 h-28 rounded-xl object-cover shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8F672B]">
                                    {suite.categoryLabel}
                                  </span>
                                  <span className="text-xs text-[#6D665C]">
                                    • {suite.areaSqm} m² • {suite.thermalTemp.split(" ")[0]}
                                  </span>
                                </div>
                                <h3 className="font-display text-2xl font-semibold text-[#171513] mt-0.5">
                                  {suite.name}
                                </h3>
                                <p className="text-xs text-[#57524A] mt-1">{suite.tagline}</p>
                              </div>
                              <div className="text-left sm:text-right shrink-0">
                                <span className="text-xs text-[#8E867B] line-through block tabular-nums">
                                  OTA: {formatPrice(suite.otaNightlyPrice)}
                                </span>
                                <span className="text-xl font-bold text-[#171513] tabular-nums">
                                  {formatPrice(suite.directNightlyPrice)}
                                </span>
                                <span className="text-xs text-[#6D665C] block">{t.booking.perNight}</span>
                                <span
                                  className={`mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${selected
                                    ? "bg-[#141210] text-[#F3D89F]"
                                    : "bg-[#EDE7DC] text-[#2E2A25]"
                                    }`}
                                >
                                  {selected ? (
                                    <>
                                      <Check className="w-3.5 h-3.5" /> {t.booking.selected}
                                    </>
                                  ) : (
                                    t.booking.select
                                  )}
                                </span>
                              </div>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </section>

                  {/* Board Plan */}
                  <section className="p-6 sm:p-8 rounded-3xl bg-white border border-[#171513]/8 shadow-sm">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171513] mb-5">
                      {t.booking.s1BoardTitle}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {boardPlans.map((plan) => {
                        const active = boardPlanId === plan.id;
                        return (
                          <label
                            key={plan.id}
                            className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${active
                              ? "border-[#B88A44] bg-[#FAF8F4]"
                              : "border-[#171513]/8 hover:border-[#171513]/20"
                              }`}
                          >
                            <div>
                              <input
                                type="radio"
                                name="boardPlan"
                                value={plan.id}
                                checked={active}
                                onChange={() => setBoardPlanId(plan.id)}
                                className="sr-only"
                              />
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-sans text-base font-semibold text-[#171513]">
                                  {plan.name}
                                </h3>
                                <span className="text-xs font-bold text-[#1B4D3E] shrink-0 tabular-nums">
                                  {plan.extraPerAdultPerNight === 0
                                    ? t.booking.included
                                    : `+${formatPrice(plan.extraPerAdultPerNight)} ${t.booking.perPerson}`}
                                </span>
                              </div>
                              <p className="text-xs text-[#6D665C] mt-1">{plan.subtitle}</p>
                              <ul className="mt-4 space-y-2">
                                {plan.inclusions.map((inc) => (
                                  <li key={inc} className="text-xs text-[#3D3831] flex items-start gap-2">
                                    <Check className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0 mt-0.5" />
                                    <span>{inc}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </section>

                  {/* Add-ons */}
                  <section className="p-6 sm:p-8 rounded-3xl bg-white border border-[#171513]/8 shadow-sm">
                    <div className="mb-5">
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171513]">
                        {t.booking.s1AddonsTitle}
                      </h2>
                      <p className="text-xs text-[#6D665C] mt-1">{t.booking.s1AddonsSub}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {addOns.map((addon) => {
                        const checked = selectedAddOnIds.includes(addon.id);
                        return (
                          <label
                            key={addon.id}
                            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between gap-3 ${checked
                              ? "border-[#1B4D3E] bg-[#1B4D3E]/[0.04]"
                              : "border-[#171513]/8 hover:border-[#171513]/20"
                              }`}
                          >
                            <div className="flex items-start gap-3">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleAddOn(addon.id)}
                                className="mt-1 w-4 h-4 accent-[#1B4D3E] shrink-0"
                              />
                              <div>
                                <span className="text-[11px] font-semibold text-[#8F672B] block">
                                  {addon.duration}
                                </span>
                                <span className="text-sm font-semibold text-[#171513] block">
                                  {addon.name}
                                </span>
                                <p className="text-xs text-[#57524A] mt-1 leading-relaxed">
                                  {addon.description}
                                </p>
                              </div>
                            </div>
                            <div className="pl-7 flex items-center justify-between text-xs">
                              <span className="text-[#6D665C]">{addon.priceUnit}</span>
                              <strong className="text-sm font-bold text-[#171513] tabular-nums">
                                +{formatPrice(addon.price)}
                              </strong>
                            </div>
                          </label>
                        );
                      })}
                    </div>

                    <div className="mt-8 flex justify-end">
                      <button
                        type="button"
                        onClick={() => moveStep(2)}
                        className="h-13 px-8 rounded-full bg-[#B88A44] hover:bg-[#9E7332] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#B88A44]/25 transition-colors cursor-pointer"
                      >
                        {t.booking.nextGuest}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </section>
                </motion.div>
              )}

              {step === 2 && (
                <motion.form
                  key="step-2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  onSubmit={handleStep2Submit}
                  noValidate
                  className="p-6 sm:p-8 rounded-3xl bg-white border border-[#171513]/8 shadow-sm space-y-6"
                >
                  <div>
                    <h2
                      ref={stepHeadingRef}
                      tabIndex={-1}
                      className="font-display text-3xl font-semibold text-[#171513] outline-none"
                    >
                      {t.booking.s2Title}
                    </h2>
                    <p className="text-sm text-[#57524A] mt-1">{t.booking.s2Sub}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="guest-fullName" className="block text-sm font-medium text-[#171513] mb-1.5">
                        {t.booking.fullName} <span aria-hidden="true" className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        id="guest-fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        enterKeyHint="next"
                        value={guest.fullName}
                        onChange={(e) => handleFieldChange("fullName", e.target.value)}
                        onBlur={() => handleFieldBlur("fullName")}
                        aria-invalid={Boolean(touched.fullName && errors.fullName)}
                        aria-describedby={errors.fullName ? "err-fullName" : undefined}
                        placeholder={t.booking.fullNamePh}
                        className="w-full h-12 px-4 rounded-xl border border-[#171513]/18 bg-[#FAF8F4] text-[#171513]"
                      />
                      {touched.fullName && errors.fullName && (
                        <p id="err-fullName" role="alert" className="mt-1.5 text-xs text-[#B91C1C] font-medium">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="guest-email" className="block text-sm font-medium text-[#171513] mb-1.5">
                        {t.booking.email} <span aria-hidden="true" className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        id="guest-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        value={guest.email}
                        onChange={(e) => handleFieldChange("email", e.target.value)}
                        onBlur={() => handleFieldBlur("email")}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={errors.email ? "err-email" : undefined}
                        placeholder={t.booking.emailPh}
                        className="w-full h-12 px-4 rounded-xl border border-[#171513]/18 bg-[#FAF8F4] text-[#171513]"
                      />
                      {touched.email && errors.email && (
                        <p id="err-email" role="alert" className="mt-1.5 text-xs text-[#B91C1C] font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="guest-phone" className="block text-sm font-medium text-[#171513] mb-1.5">
                        {t.booking.phone} <span aria-hidden="true" className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        id="guest-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        enterKeyHint="next"
                        value={guest.phone}
                        onChange={(e) => handleFieldChange("phone", e.target.value)}
                        onBlur={() => handleFieldBlur("phone")}
                        aria-invalid={Boolean(touched.phone && errors.phone)}
                        aria-describedby={errors.phone ? "err-phone" : undefined}
                        placeholder={t.booking.phonePh}
                        className="w-full h-12 px-4 rounded-xl border border-[#171513]/18 bg-[#FAF8F4] text-[#171513]"
                      />
                      {touched.phone && errors.phone && (
                        <p id="err-phone" role="alert" className="mt-1.5 text-xs text-[#B91C1C] font-medium">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="guest-arrival" className="block text-sm font-medium text-[#171513] mb-1.5">
                        {t.booking.arrival}
                      </label>
                      <select
                        id="guest-arrival"
                        name="arrivalTime"
                        value={guest.arrivalTime}
                        onChange={(e) => updateGuest({ arrivalTime: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl border border-[#171513]/18 bg-[#FAF8F4] text-[#171513]"
                      >
                        {t.booking.arrivalOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="guest-pillow" className="block text-sm font-medium text-[#171513] mb-1.5">
                        {t.booking.pillow}
                      </label>
                      <select
                        id="guest-pillow"
                        name="pillowPreference"
                        value={guest.pillowPreference}
                        onChange={(e) => updateGuest({ pillowPreference: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl border border-[#171513]/18 bg-[#FAF8F4] text-[#171513]"
                      >
                        {t.booking.pillowOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="guest-notes" className="block text-sm font-medium text-[#171513] mb-1.5">
                        {t.booking.notes}
                      </label>
                      <textarea
                        id="guest-notes"
                        name="specialRequests"
                        rows={3}
                        value={guest.specialRequests}
                        onChange={(e) => updateGuest({ specialRequests: e.target.value })}
                        placeholder={t.booking.notesPh}
                        className="w-full p-4 rounded-xl border border-[#171513]/18 bg-[#FAF8F4] text-[#171513]"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#171513]/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => moveStep(1)}
                      enterKeyHint="previous"
                      className="h-12 px-6 rounded-full border border-[#171513]/15 bg-white hover:bg-[#FAF8F4] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      {t.booking.back}
                    </button>
                    <button
                      type="submit"
                      enterKeyHint="next"
                      className="h-12 px-8 rounded-full bg-[#B88A44] hover:bg-[#9E7332] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#B88A44]/20 cursor-pointer"
                    >
                      {t.booking.nextPayment}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}

              {step === 3 && (
                <motion.form
                  key="step-3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  onSubmit={handleFinalConfirm}
                  className="p-6 sm:p-8 rounded-3xl bg-white border border-[#171513]/8 shadow-sm space-y-6"
                >
                  <div>
                    <h2
                      ref={stepHeadingRef}
                      tabIndex={-1}
                      className="font-display text-3xl font-semibold text-[#171513] outline-none"
                    >
                      {t.booking.s3Title}
                    </h2>
                    <p className="text-sm text-[#57524A] mt-1">{t.booking.s3Sub}</p>
                  </div>

                  <fieldset className="space-y-3">
                    <legend className="sr-only">{t.booking.paymentPref}</legend>
                    {(
                      [
                        {
                          id: "hotel" as PaymentMethod,
                          title: t.booking.payHotelTitle,
                          desc: t.booking.payHotelDesc,
                          badge: t.booking.payHotelBadge,
                          icon: Building2,
                        },
                        {
                          id: "eft" as PaymentMethod,
                          title: t.booking.payEftTitle,
                          desc: t.booking.payEftDesc,
                          badge: t.booking.payEftBadge,
                          icon: Landmark,
                        },
                        {
                          id: "card" as PaymentMethod,
                          title: t.booking.payCardTitle,
                          desc: t.booking.payCardDesc,
                          badge: t.booking.payCardBadge,
                          icon: CreditCard,
                        },
                      ] as const
                    ).map((option) => {
                      const Icon = option.icon;
                      const active = paymentMethod === option.id;
                      return (
                        <label
                          key={option.id}
                          className={`flex items-start gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${active
                            ? "border-[#B88A44] bg-[#FAF8F4]"
                            : "border-[#171513]/8 hover:border-[#171513]/20"
                            }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={option.id}
                            checked={active}
                            onChange={() => setPaymentMethod(option.id)}
                            className="mt-1 w-4 h-4 accent-[#B88A44]"
                          />
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-2 font-semibold text-sm sm:text-base text-[#171513]">
                                <Icon className="w-4 h-4 text-[#B88A44]" />
                                {option.title}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-[#1B4D3E]/12 text-[#1B4D3E] text-[11px] font-bold">
                                {option.badge}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-[#57524A] mt-1.5 leading-relaxed">
                              {option.desc}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </fieldset>

                  {paymentMethod === "card" && (
                    <div className="p-5 rounded-2xl bg-[#FAF8F4] border border-[#171513]/12 space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#1B4D3E]">
                        <Lock className="w-4 h-4" /> {t.booking.sslLabel}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label htmlFor="cc-num" className="block text-xs font-medium text-[#3D3831] mb-1">
                            {t.booking.cardNum}
                          </label>
                          <input
                            id="cc-num"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-number"
                            placeholder="4543 •••• •••• 9012"
                            className="w-full h-12 px-4 rounded-xl border border-[#171513]/15 bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="cc-exp" className="block text-xs font-medium text-[#3D3831] mb-1">
                            {t.booking.cardExp}
                          </label>
                          <input
                            id="cc-exp"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            placeholder="08/29"
                            className="w-full h-12 px-4 rounded-xl border border-[#171513]/15 bg-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="cc-csc" className="block text-xs font-medium text-[#3D3831] mb-1">
                            {t.booking.cardCsc}
                          </label>
                          <input
                            id="cc-csc"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            placeholder="•••"
                            className="w-full h-12 px-4 rounded-xl border border-[#171513]/15 bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="p-4 rounded-2xl bg-[#EDE7DC]/70 text-xs text-[#3D3831] leading-relaxed">
                    <strong>{t.booking.cancelPolicyStrong}</strong> {t.booking.cancelPolicyText}
                  </div>

                  <div className="pt-4 border-t border-[#171513]/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => moveStep(2)}
                      className="h-12 px-6 rounded-full border border-[#171513]/15 bg-white hover:bg-[#FAF8F4] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      {t.booking.editInfo}
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="h-13 px-8 rounded-full bg-[#1B4D3E] hover:bg-[#153E32] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
                    >
                      {submitting
                        ? t.booking.confirming
                        : `${t.booking.completeCta} — ${formatPrice(pricing.finalTotal)}`}
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT STICKY SUMMARY */}
          <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-5">
            <div className="rounded-3xl bg-[#141210] text-white p-6 sm:p-7 border border-white/10 shadow-2xl">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AE6A]">
                  {t.booking.summaryTitle}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#1B4D3E] text-[#6EE7B7] text-[11px] font-bold">
                  {t.comparison.zeroCommission}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3.5">
                <img
                  src={localizedSelectedSuite.image}
                  alt={localizedSelectedSuite.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/15"
                />
                <div>
                  <h3 className="font-display text-xl font-semibold text-white leading-tight">
                    {localizedSelectedSuite.name}
                  </h3>
                  <p className="text-xs text-[#A39A8E] mt-1">{localizedBoardPlan.name}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-white/[0.05] border border-white/10 text-xs">
                <div>
                  <span className="text-white/50 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#D4AE6A]" /> {t.booking.summaryDate}
                  </span>
                  <span className="font-semibold text-white mt-1 block">
                    {checkIn} → {checkOut}
                  </span>
                </div>
                <div>
                  <span className="text-white/50 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#D4AE6A]" /> {t.booking.summaryDuration}
                  </span>
                  <span className="font-semibold text-white mt-1 block">
                    {nights} {t.lookup.nights} • {adults} {t.booking.adultUnit}
                    {children > 0 ? `, ${children}` : ""}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="sidebar-promo" className="text-[11px] uppercase tracking-wider text-white/60 block mb-1.5">
                  {t.booking.promoLabel}
                </label>
                <div className="flex gap-2">
                  <input
                    id="sidebar-promo"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    autoCorrect="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    className="flex-1 h-10 px-3 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-[#F3D89F]"
                  />
                  <span className="h-10 px-3 rounded-xl bg-white/5 border border-white/10 inline-flex items-center gap-1 text-[11px] text-[#6EE7B7]">
                    <Tag className="w-3.5 h-3.5" />
                    {promoApplied ? t.booking.promoActive : t.booking.promoIdle}
                  </span>
                </div>
              </div>

              <dl className="mt-5 pt-5 border-t border-white/10 space-y-2.5 text-sm">
                <div className="flex justify-between text-white/60">
                  <dt>{t.booking.lineOta} ({nights})</dt>
                  <dd className="line-through tabular-nums">{formatPrice(pricing.otaRoomTotal)}</dd>
                </div>
                <div className="flex justify-between text-[#6EE7B7] font-medium">
                  <dt>{t.booking.lineDirect}</dt>
                  <dd className="tabular-nums">
                    -{formatPrice(pricing.otaRoomTotal - pricing.directRoomTotal)}
                  </dd>
                </div>
                {pricing.boardTotal > 0 && (
                  <div className="flex justify-between text-white/85">
                    <dt>{t.booking.lineBoard}</dt>
                    <dd className="tabular-nums">+{formatPrice(pricing.boardTotal)}</dd>
                  </div>
                )}
                {pricing.addOnsTotal > 0 && (
                  <div className="flex justify-between text-white/85">
                    <dt>{t.booking.lineAddons}</dt>
                    <dd className="tabular-nums">+{formatPrice(pricing.addOnsTotal)}</dd>
                  </div>
                )}
                {pricing.promoExtraDiscount > 0 && (
                  <div className="flex justify-between text-[#6EE7B7]">
                    <dt>{t.booking.linePromo} ({promoCode.toUpperCase()})</dt>
                    <dd className="tabular-nums">-{formatPrice(pricing.promoExtraDiscount)}</dd>
                  </div>
                )}
                {pricing.eftDiscount > 0 && (
                  <div className="flex justify-between text-[#6EE7B7]">
                    <dt>{t.booking.lineEft}</dt>
                    <dd className="tabular-nums">-{formatPrice(pricing.eftDiscount)}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 pt-5 border-t border-white/15">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-xs text-white/60 block">{t.booking.netTotal}</span>
                    <span className="text-[11px] text-[#6EE7B7] font-semibold">
                      {t.booking.taxesIncluded}
                    </span>
                  </div>
                  <span className="text-3xl font-bold text-[#F3D89F] tabular-nums">
                    {formatPrice(pricing.finalTotal)}
                  </span>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-[#1B4D3E]/40 border border-[#6EE7B7]/25 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#A7F3D0] font-medium">
                    <Sparkles className="w-4 h-4" /> {t.booking.totalDirectGain}
                  </span>
                  <strong className="text-white font-bold tabular-nums">
                    {formatPrice(pricing.totalSaved)}
                  </strong>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#171513]/8 text-xs text-[#57524A] space-y-2">
              <p className="font-semibold text-[#171513]">{t.booking.freePerksTitle}</p>
              {t.booking.freePerks.map((perk) => (
                <p key={perk} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#1B4D3E]" /> {perk}
                </p>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
