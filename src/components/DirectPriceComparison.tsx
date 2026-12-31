import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, X, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";

export function DirectPriceComparison() {
  const navigate = useNavigate();
  const { setSelectedSuiteId } = useBooking();
  const { suites, t, formatPrice } = useLanguage();
  const [compareSuiteId, setCompareSuiteId] = useState(suites[0].id);
  const [compareNights, setCompareNights] = useState(2);

  const suite = suites.find((s) => s.id === compareSuiteId) ?? suites[0];
  const otaTotal = suite.otaNightlyPrice * compareNights;
  const directTotal = suite.directNightlyPrice * compareNights;
  const saved = otaTotal - directTotal;

  const handleBookSelected = () => {
    setSelectedSuiteId(suite.id);
    navigate("/rezervasyon");
  };

  return (
    <section className="py-20 sm:py-24 bg-[#141210] text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[#B88A44]/12 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B88A44]/15 border border-[#B88A44]/35 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AE6A]">
              <Sparkles className="w-3.5 h-3.5" />
              {t.comparison.badge}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-[-0.01em]">
              {t.comparison.titleStart}{" "}
              <span className="text-[#D4AE6A] italic">{t.comparison.titleAccent}</span>{" "}
              {t.comparison.titleEnd}
            </h2>
            <p className="text-[#B8B0A4] text-base leading-relaxed">{t.comparison.desc}</p>

            {/* Interactive Controls */}
            <div className="space-y-4 pt-2">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A39A8E] mb-2">
                  {t.comparison.suiteLabel}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {suites.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCompareSuiteId(item.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                        compareSuiteId === item.id
                          ? "bg-[#B88A44]/20 border-[#D4AE6A] text-white"
                          : "bg-white/5 border-white/10 text-[#B8B0A4] hover:border-white/25"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A39A8E] mb-2">
                  {t.comparison.durationLabel}
                </span>
                <div className="inline-flex p-1 rounded-full bg-white/5 border border-white/10">
                  {[2, 3, 5, 7].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setCompareNights(n)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        compareNights === n
                          ? "bg-[#B88A44] text-white shadow"
                          : "text-[#B8B0A4] hover:text-white"
                      }`}
                    >
                      {n} {t.comparison.nightUnit}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Comparison Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* OTA Card */}
            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#A39A8E]">
                    {t.comparison.otaHeader}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/8 text-[11px] text-[#B8B0A4]">
                    {t.comparison.otaSub}
                  </span>
                </div>
                <p className="font-display text-2xl font-medium text-white/80 mt-4">{suite.name}</p>
                <div className="mt-5 pb-5 border-b border-white/10">
                  <div className="text-3xl sm:text-4xl font-bold text-white/50 line-through tabular-nums">
                    {formatPrice(otaTotal)}
                  </div>
                  <p className="text-xs text-[#8E867B] mt-1">
                    {compareNights} {t.comparison.otaNote}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-[#A39A8E]">
                  {t.comparison.otaCons.map((con) => (
                    <li key={con} className="flex items-center gap-2.5">
                      <X className="w-4 h-4 text-rose-400 shrink-0" /> {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct Official Card */}
            <motion.div
              layout
              className="rounded-3xl bg-gradient-to-b from-[#25201A] to-[#1A1713] border-2 border-[#C99B52] p-7 flex flex-col justify-between shadow-2xl shadow-[#B88A44]/15 relative"
            >
              <div className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-[#1B4D3E] border border-[#6EE7B7]/40 text-xs font-bold text-[#6EE7B7] shadow-lg tabular-nums">
                {formatPrice(saved)} {t.comparison.savedSuffix}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#D4AE6A]">
                    {t.comparison.directHeader}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6EE7B7]">
                    <ShieldCheck className="w-3.5 h-3.5" /> {t.comparison.zeroCommission}
                  </span>
                </div>
                <p className="font-display text-2xl font-semibold text-white mt-4">{suite.name}</p>
                <div className="mt-5 pb-5 border-b border-white/10">
                  <div className="text-4xl sm:text-5xl font-bold text-[#F3D89F] tabular-nums">
                    {formatPrice(directTotal)}
                  </div>
                  <p className="text-xs text-[#D4AE6A] mt-1 font-medium">
                    {compareNights} {t.comparison.directNote}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-white/90">
                  {t.comparison.directPros.map((pro) => (
                    <li key={pro} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#6EE7B7] shrink-0" /> {pro}
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                onClick={handleBookSelected}
                className="mt-8 w-full h-13 rounded-2xl bg-[#B88A44] hover:bg-[#C99B52] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#B88A44]/25 transition-colors cursor-pointer"
              >
                {t.comparison.cta}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
