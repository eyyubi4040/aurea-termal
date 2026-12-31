import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShieldCheck, Search, PhoneCall, CheckCircle2, CalendarDays, Globe } from "lucide-react";
import { NativeModal } from "./NativeModal";
import { useBooking, type ConfirmedReservation } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { LANGUAGES } from "../data/translations";
import { MEDIA } from "../data/resortData";

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { findReservationByPnr, reservations } = useBooking();
  const { lang, setLang, t, formatPrice } = useLanguage();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lookupOpen, setLookupOpen] = useState(false);
  const [pnrQuery, setPnrQuery] = useState("");
  const [lookupResult, setLookupResult] = useState<ConfirmedReservation | null | "not-found">(null);

  const isHeroTransparent = pathname === "/" && !scrolled && !mobileOpen;

  const navLinks = [
    { to: "/odalar", label: t.nav.rooms },
    { to: "/termal-spa", label: t.nav.spa },
    { to: "/gastronomi", label: t.nav.gastronomy },
    { to: "/hakkimizda", label: t.nav.about },
    { to: "/iletisim", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findReservationByPnr(pnrQuery);
    setLookupResult(found ?? "not-found");
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${isHeroTransparent
          ? "bg-gradient-to-b from-[#141210]/78 via-[#141210]/38 to-transparent text-white"
          : "bg-[#FAF8F4]/95 backdrop-blur-xl text-[#171513] border-b border-[#171513]/8 shadow-sm"
          }`}
      >
        {/* Top Micro Trust Bar */}
        <div
          className={`hidden md:block border-b text-xs transition-colors ${isHeroTransparent
            ? "border-white/10 bg-[#141210]/40 text-white/85"
            : "border-[#171513]/6 bg-[#141210] text-[#E6DFD3]"
            }`}
        >
          <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between gap-4">
            <div className="flex items-center gap-5 min-w-0">
              <span className="inline-flex items-center gap-2 font-medium truncate">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AE6A] shrink-0" />
                {t.nav.topBarGuarantee}
              </span>
              <span className="hidden xl:inline text-white/40">|</span>
              <span className="hidden xl:inline text-white/75 shrink-0">{t.nav.topBarSpring}</span>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setLookupResult(null);
                  setLookupOpen(true);
                }}
                className="inline-flex items-center gap-1.5 hover:text-[#D4AE6A] transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                {t.nav.lookup}
                {reservations.length > 0 && (
                  <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-[#B88A44] text-white font-semibold">
                    {reservations.length}
                  </span>
                )}
              </button>
              <a
                href="tel:+903860000000"
                className="inline-flex items-center gap-1.5 hover:text-[#D4AE6A] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                +90 (386) 000 00 00
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Row — Kutusuz & büyütülmüş zıt kontrastlı logo */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-22 sm:h-24 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center shrink-0 focus-visible:rounded-lg cursor-pointer"
            aria-label="Aurea Termal & Spa Sanctuary — Ana Sayfa"
            title="Ana Sayfa"
          >
            <img
              src={isHeroTransparent ? MEDIA.logoLight : MEDIA.logo}
              alt="Aurea Termal & Spa Sanctuary"
              className="h-14 sm:h-16 lg:h-[74px] w-auto object-contain transition-all duration-300 hover:scale-[1.02] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
            />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap ${active
                    ? isHeroTransparent
                      ? "text-[#D4AE6A]"
                      : "text-[#8F672B]"
                    : isHeroTransparent
                      ? "text-white/90 hover:text-white"
                      : "text-[#2E2A25] hover:text-[#8F672B]"
                    }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 inset-x-0 h-0.5 bg-[#B88A44] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right: Language Switcher + Primary Direct CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label={t.nav.langLabel}
              className={`inline-flex items-center p-1 rounded-full border transition-colors ${isHeroTransparent
                ? "bg-white/10 border-white/18 text-white"
                : "bg-[#EDE7DC]/80 border-[#171513]/10 text-[#171513]"
                }`}
            >
              <Globe
                aria-hidden="true"
                className={`w-3.5 h-3.5 ml-2 mr-1 ${isHeroTransparent ? "text-[#D4AE6A]" : "text-[#8F672B]"
                  }`}
              />
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    aria-pressed={active}
                    title={item.name}
                    className={`h-8 px-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${active
                      ? isHeroTransparent
                        ? "bg-[#B88A44] text-white shadow-sm"
                        : "bg-[#141210] text-[#F3D89F] shadow-sm"
                      : isHeroTransparent
                        ? "text-white/75 hover:text-white"
                        : "text-[#57524A] hover:text-[#171513]"
                      }`}
                  >
                    {item.short}
                  </button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={() => navigate("/rezervasyon")}
              className="h-11 px-5 rounded-full bg-[#B88A44] hover:bg-[#9E7332] text-white text-sm font-semibold tracking-wide shadow-md shadow-[#B88A44]/20 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <CalendarDays className="w-4 h-4" />
              {t.nav.directBooking}
              <span className="px-2 py-0.5 text-[11px] rounded-full bg-white/20 font-bold">
                -%18
              </span>
            </motion.button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const idx = LANGUAGES.findIndex((l) => l.code === lang);
                setLang(LANGUAGES[(idx + 1) % LANGUAGES.length].code);
              }}
              aria-label={t.nav.langLabel}
              className={`h-10 px-3 rounded-full text-xs font-semibold inline-flex items-center gap-1 border transition-colors ${isHeroTransparent
                ? "border-white/20 bg-white/10 text-white"
                : "border-[#171513]/12 bg-white text-[#171513]"
                }`}
            >
              <Globe className="w-3.5 h-3.5 text-[#D4AE6A]" />
              {lang.toUpperCase()}
            </button>

            <Link
              to="/rezervasyon"
              className="h-10 px-3.5 rounded-full bg-[#B88A44] text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              {t.nav.bookShort}
              <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[10px]">-%18</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors ${isHeroTransparent
                ? "border-white/20 bg-white/10 text-white"
                : "border-[#171513]/12 bg-white text-[#171513]"
                }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#FAF8F4] text-[#171513] border-t border-[#171513]/10 overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-2">
                <div
                  role="group"
                  aria-label={t.nav.langLabel}
                  className="grid grid-cols-3 gap-2 mb-3 p-1.5 rounded-2xl bg-[#EDE7DC]"
                >
                  {LANGUAGES.map((item) => {
                    const active = lang === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setLang(item.code)}
                        aria-pressed={active}
                        className={`h-10 rounded-xl text-xs font-semibold transition-all cursor-pointer ${active
                          ? "bg-[#141210] text-[#F3D89F] shadow-sm"
                          : "text-[#57524A] hover:text-[#171513]"
                          }`}
                      >
                        {item.short} • {item.name}
                      </button>
                    );
                  })}
                </div>

                {navLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`py-3 px-4 rounded-xl text-base font-medium transition-colors ${pathname === item.to
                      ? "bg-[#141210] text-white"
                      : "hover:bg-[#EDE7DC] text-[#171513]"
                      }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-4 mt-2 border-t border-[#171513]/10 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setLookupResult(null);
                      setLookupOpen(true);
                    }}
                    className="h-12 px-4 rounded-xl border border-[#171513]/15 bg-white text-sm font-medium inline-flex items-center justify-center gap-2"
                  >
                    <Search className="w-4 h-4 text-[#B88A44]" />
                    {t.nav.lookupMobile}
                  </button>
                  <Link
                    to="/rezervasyon"
                    className="h-12 px-4 rounded-xl bg-[#B88A44] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
                  >
                    {t.nav.bookMobile}
                  </Link>
                </div>
              </div >
            </motion.div >
          )
          }
        </AnimatePresence >
      </header >

      {/* PNR Lookup Native Dialog */}
      < NativeModal
        open={lookupOpen}
        onClose={() => setLookupOpen(false)}
        title={t.lookup.title}
        subtitle={t.lookup.subtitle}
      >
        <form onSubmit={handleLookup} className="space-y-4">
          <div>
            <label htmlFor="pnr-lookup-input" className="block text-sm font-medium text-[#2E2A25] mb-1.5">
              {t.lookup.label}
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="pnr-lookup-input"
                name="pnr"
                type="text"
                required
                value={pnrQuery}
                onChange={(e) => setPnrQuery(e.target.value)}
                placeholder={t.lookup.placeholder}
                autoCorrect="off"
                autoCapitalize="characters"
                spellCheck={false}
                className="flex-1 h-12 px-4 rounded-xl border border-[#171513]/18 bg-white text-[#171513] placeholder:text-[#8E867B]"
              />
              <button
                type="submit"
                className="h-12 px-6 rounded-xl bg-[#141210] hover:bg-[#2C2722] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.lookup.submit}
              </button>
            </div>
          </div>
        </form>

        {
          reservations.length > 0 && (
            <div className="mt-5 pt-5 border-t border-[#171513]/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6D665C] mb-3">
                {t.lookup.recentTitle}
              </p>
              <div className="space-y-2">
                {reservations.map((res) => (
                  <button
                    key={res.pnr}
                    type="button"
                    onClick={() => {
                      setPnrQuery(res.pnr);
                      setLookupResult(res);
                    }}
                    className="w-full text-left p-3.5 rounded-xl border border-[#171513]/10 bg-white hover:border-[#B88A44] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <span className="font-mono text-sm font-bold text-[#1B4D3E]">{res.pnr}</span>
                      <p className="text-sm font-medium text-[#171513]">{res.suiteName}</p>
                      <p className="text-xs text-[#6D665C]">
                        {res.checkIn} → {res.checkOut} ({res.nights} {t.lookup.nights})
                      </p>
                    </div>
                    <span className="text-sm font-bold tabular-nums text-[#171513]">
                      {formatPrice(res.directTotal)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )
        }

        {
          lookupResult === "not-found" && (
            <div role="status" className="mt-5 p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]">
              {t.lookup.notFound}
            </div>
          )
        }

        {
          lookupResult && lookupResult !== "not-found" && (
            <div role="status" className="mt-5 p-5 rounded-2xl bg-[#141210] text-white space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE7B7]">
                  <CheckCircle2 className="w-4 h-4" /> {t.lookup.confirmedBadge}
                </span>
                <span className="font-mono text-sm font-bold text-[#D4AE6A]">{lookupResult.pnr}</span>
              </div>
              <h2 className="font-display text-2xl font-semibold">{lookupResult.suiteName}</h2>
              <div className="grid grid-cols-2 gap-3 text-xs text-white/80 pt-2 border-t border-white/10">
                <div>
                  <span className="block text-white/50">{t.lookup.guest}</span>
                  <span className="font-medium text-white">{lookupResult.guest.fullName || t.lookup.guest}</span>
                </div>
                <div>
                  <span className="block text-white/50">{t.lookup.dates}</span>
                  <span className="font-medium text-white">
                    {lookupResult.checkIn} – {lookupResult.checkOut} ({lookupResult.nights} {t.lookup.nights})
                  </span>
                </div>
                <div>
                  <span className="block text-white/50">{t.lookup.board}</span>
                  <span className="font-medium text-white">{lookupResult.boardPlanName}</span>
                </div>
                <div>
                  <span className="block text-white/50">{t.lookup.total}</span>
                  <span className="font-semibold text-[#D4AE6A] tabular-nums">
                    {formatPrice(lookupResult.directTotal)}
                  </span>
                </div>
              </div>
            </div>
          )
        }
      </NativeModal >
    </>
  );
}
