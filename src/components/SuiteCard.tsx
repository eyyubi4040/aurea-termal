import { motion } from "framer-motion";
import { Maximize2, Users, Thermometer, Check, ArrowRight, Eye } from "lucide-react";
import { type SuiteRoom } from "../data/resortData";
import { useLanguage } from "../context/LanguageContext";

interface SuiteCardProps {
  suite: SuiteRoom;
  onInspect: (suite: SuiteRoom) => void;
  onBook: (suite: SuiteRoom) => void;
}

export function SuiteCard({ suite, onInspect, onBook }: SuiteCardProps) {
  const { t, formatPrice } = useLanguage();
  const nightlySavings = suite.otaNightlyPrice - suite.directNightlyPrice;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group rounded-3xl bg-white border border-[#171513]/8 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#B88A44]/40 transition-all flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#1E1B18]">
        <img
          src={suite.image}
          alt={suite.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/70 via-transparent to-[#141210]/20" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-[#141210]/75 backdrop-blur-md border border-white/15 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F3D89F]">
            {suite.categoryLabel}
          </span>
          {suite.remainingUnits <= 2 && (
            <span className="px-3 py-1 rounded-full bg-[#1B4D3E]/90 backdrop-blur-md text-[11px] font-semibold text-[#A7F3D0]">
              {t.suiteCard.lastUnits.replace("{n}", String(suite.remainingUnits))}
            </span>
          )}
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5 text-[#D4AE6A]" />
              {suite.areaSqm} m²
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#D4AE6A]" />
              {suite.maxGuests} {t.suiteCard.guests}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <Thermometer className="w-3.5 h-3.5 text-[#D4AE6A]" />
              {suite.thermalTemp.split(" ")[0]}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onInspect(suite)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-[11px] font-medium transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            {t.suiteCard.inspect}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#171513] leading-snug">
            {suite.name}
          </h3>
          <p className="mt-2 text-sm text-[#57524A] leading-relaxed">{suite.tagline}</p>

          <ul className="mt-4 space-y-2">
            {suite.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-[#3D3831]">
                <Check className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pricing Footer */}
        <div className="mt-6 pt-5 border-t border-[#171513]/8">
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-[#8E867B] line-through tabular-nums">
                  {formatPrice(suite.otaNightlyPrice)}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#1B4D3E]/10 text-[#1B4D3E] text-[11px] font-bold tabular-nums">
                  {t.suiteCard.savingsTag.replace("{amount}", formatPrice(nightlySavings))}
                </span>
              </div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-[#171513] tabular-nums">
                  {formatPrice(suite.directNightlyPrice)}
                </span>
                <span className="text-xs text-[#6D665C]">{t.suiteCard.perNightDirect}</span>
              </div>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => onBook(suite)}
              className="h-11 px-5 rounded-full bg-[#141210] hover:bg-[#B88A44] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
            >
              {t.suiteCard.bookDirect}
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
