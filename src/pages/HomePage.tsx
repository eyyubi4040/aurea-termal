import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Star,
  ShieldCheck,
  Droplets,
  Sparkles,
  ArrowRight,
  Clock,
  CreditCard,
  RotateCcw,
  Award,
  UtensilsCrossed,
  Flame,
  CheckCircle2,
} from "lucide-react";
import { MEDIA, type SuiteRoom } from "../data/resortData";
import { QuickBookingBar } from "../components/QuickBookingBar";
import { DirectPriceComparison } from "../components/DirectPriceComparison";
import { SuiteCard } from "../components/SuiteCard";
import { SuiteDetailModal } from "../components/SuiteDetailModal";
import { FaqAccordion } from "../components/FaqAccordion";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";

const PERK_ICONS = [ShieldCheck, CreditCard, RotateCcw, Clock];

export function HomePage() {
  const navigate = useNavigate();
  const { setSelectedSuiteId } = useBooking();
  const { t, suites, directPerks, minerals, reviews } = useLanguage();
  const [inspectSuite, setInspectSuite] = useState<SuiteRoom | null>(null);

  const handleBookSuite = (suite: SuiteRoom) => {
    setSelectedSuiteId(suite.id);
    navigate("/rezervasyon");
  };

  return (
    <div>
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[92svh] flex flex-col justify-end pt-40 sm:pt-44 pb-12 sm:pb-16 overflow-hidden bg-[#141210]">
        <img
          src={MEDIA.heroPool}
          alt="Aurea Thermal & Spa Resort — 42°C infinity thermal pool"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/45 to-[#141210]/55"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 whitespace-nowrap max-w-full px-3 sm:px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs font-medium text-[#F3D89F] mb-6 overflow-hidden"
            >
              <span className="w-2 h-2 rounded-full bg-[#6EE7B7] shrink-0" />
              <span className="truncate">{t.hero.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-display text-5xl sm:text-6xl lg:text-[72px] font-semibold text-white leading-[1.06] tracking-[-0.02em]"
            >
              {t.hero.titleStart}{" "}
              <span className="italic font-normal text-[#E7C684]">{t.hero.titleAccent}</span>{" "}
              {t.hero.titleEnd}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-5 text-base sm:text-lg text-[#E6DFD3]/90 max-w-2xl leading-relaxed"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/85"
            >
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Star className="w-4 h-4 fill-[#D4AE6A] text-[#D4AE6A]" />
                <strong className="text-white">4.9 / 5</strong> {t.hero.reviewsCount}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#D4AE6A]" />
                {t.hero.license}
              </span>
            </motion.div>
          </div>

          <QuickBookingBar />
        </div>
      </section>

      {/* 2. DIRECT BOOKING PERKS STRIP */}
      <section className="py-14 bg-[#EDE7DC] border-b border-[#171513]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {directPerks.map((perk, idx) => {
              const Icon = PERK_ICONS[idx];
              return (
                <motion.div
                  key={perk.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#171513]/8 flex flex-col gap-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#141210] text-[#D4AE6A] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-sans text-base font-semibold text-[#171513]">{perk.title}</h2>
                  <p className="text-xs sm:text-sm text-[#57524A] leading-relaxed">
                    {perk.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE SUITES & THERMAL VILLAS */}
      <section className="py-20 sm:py-24 bg-[#F6F3ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
                {t.home.suitesEyebrow}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#171513] mt-3 leading-tight">
                {t.home.suitesTitle}
              </h2>
            </div>
            <Link
              to="/odalar"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#171513] hover:text-[#8F672B] transition-colors group shrink-0"
            >
              {t.home.suitesAll}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {suites.filter((s) => s.featured).map((suite) => (
              <SuiteCard
                key={suite.id}
                suite={suite}
                onInspect={setInspectSuite}
                onBook={handleBookSuite}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE LIVE OTA VS. DIRECT COMMISSION-FREE CALCULATOR */}
      <DirectPriceComparison />

      {/* 5. THERMAL SANCTUARY & 42°C MINERAL WATER BENTO GRID */}
      <section className="py-20 sm:py-24 bg-[#F6F3ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
              <Droplets className="w-4 h-4" />
              {t.home.thermalEyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#171513] mt-3 leading-tight">
              {t.home.thermalTitle}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#57524A] leading-relaxed">
              {t.home.thermalDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 relative rounded-3xl overflow-hidden min-h-[420px] flex flex-col justify-end p-8 bg-[#141210] group">
              <img
                src={MEDIA.spaHamam}
                alt={t.home.hamamTitle}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/40 to-transparent" />
              <div className="relative z-10 max-w-xl">
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold uppercase tracking-wider text-[#F3D89F]">
                  {t.home.hamamTag}
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
                  {t.home.hamamTitle}
                </h3>
                <p className="mt-2 text-sm text-white/85 leading-relaxed">{t.home.hamamDesc}</p>
                <Link
                  to="/termal-spa"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#F3D89F] hover:text-white transition-colors"
                >
                  {t.home.hamamCta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="rounded-3xl bg-[#141210] text-white p-7 border border-white/10 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AE6A]">
                      {t.home.mineralTitle}
                    </span>
                    <Flame className="w-4 h-4 text-[#D4AE6A]" />
                  </div>
                  <div className="grid grid-cols-3 gap-3 mt-5">
                    {minerals.slice(0, 6).map((m) => (
                      <div
                        key={m.symbol}
                        className="p-3 rounded-2xl bg-white/[0.05] border border-white/10"
                      >
                        <span className="text-[11px] font-mono text-[#D4AE6A] block">{m.symbol}</span>
                        <span className="text-lg font-bold text-white tabular-nums block mt-0.5">
                          {m.value}
                        </span>
                        <span className="text-[10px] text-white/60 block">
                          {m.unit} • {m.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#A39A8E] mt-5 pt-4 border-t border-white/10">
                  {t.home.mineralFootnote}
                </p>
              </div>

              <div className="relative rounded-3xl overflow-hidden min-h-[210px] p-7 flex flex-col justify-end bg-[#1E1B18] group">
                <img
                  src={MEDIA.spaRitual}
                  alt={t.home.ritualTitle}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/45 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4AE6A]">
                    {t.home.ritualTag}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-white mt-1">
                    {t.home.ritualTitle}
                  </h3>
                  <p className="text-xs text-white/80 mt-1">{t.home.ritualDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GASTRONOMY EDITORIAL SHOWCASE */}
      <section className="py-20 sm:py-24 bg-[#EDE7DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#171513]/10 aspect-[16/11]">
                <img
                  src={MEDIA.gastronomy}
                  alt={t.home.gastroTitle}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -right-5 px-5 py-4 rounded-2xl bg-[#141210] text-white shadow-xl border border-white/10">
                <UtensilsCrossed className="w-5 h-5 text-[#D4AE6A]" />
                <div>
                  <span className="block text-xs font-semibold text-[#F3D89F]">
                    {t.home.gastroBadgeTitle}
                  </span>
                  <span className="block text-[11px] text-white/75">{t.home.gastroBadgeSub}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
                {t.home.gastroEyebrow}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#171513] leading-tight">
                {t.home.gastroTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#57524A] leading-relaxed">
                {t.home.gastroDesc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {t.home.gastroBullets.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-[#2E2A25]">
                    <CheckCircle2 className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  to="/gastronomi"
                  className="h-12 px-7 rounded-full bg-[#141210] hover:bg-[#B88A44] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  {t.home.gastroCta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VERIFIED GUEST REVIEWS */}
      <section className="py-20 sm:py-24 bg-[#FAF8F4] border-b border-[#171513]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
                <Sparkles className="w-3.5 h-3.5" />
                {t.home.reviewsEyebrow}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#171513] mt-3">
                {t.home.reviewsTitle}
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-[#171513]/8">
              <div className="flex items-center gap-0.5 text-[#B88A44]">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <div className="text-xs">
                <strong className="text-[#171513] text-sm">4.9 / 5.0</strong>
                <span className="block text-[#6D665C]">{t.home.reviewsSub}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="p-7 rounded-3xl bg-white border border-[#171513]/8 shadow-sm flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5 text-[#B88A44]">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#1B4D3E]/10 text-[#1B4D3E] text-[11px] font-bold">
                      {review.savedAmount}
                    </span>
                  </div>
                  <p className="text-sm text-[#2E2A25] leading-relaxed">“{review.comment}”</p>
                </div>

                <div className="pt-4 border-t border-[#171513]/8 flex items-center justify-between">
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[#171513]">{review.name}</h3>
                    <p className="text-xs text-[#6D665C]">{review.stay}</p>
                  </div>
                  <span className="text-[11px] text-[#8E867B]">{review.location}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <FaqAccordion />

      <SuiteDetailModal
        suite={inspectSuite}
        onClose={() => setInspectSuite(null)}
        onBook={handleBookSuite}
      />
    </div>
  );
}
