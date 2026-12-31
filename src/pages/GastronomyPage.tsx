import { Link } from "react-router-dom";
import { UtensilsCrossed, Clock, Leaf, ArrowRight, Sparkles } from "lucide-react";
import { MEDIA } from "../data/resortData";
import { useLanguage } from "../context/LanguageContext";

export function GastronomyPage() {
  const { t, diningVenues } = useLanguage();

  return (
    <div className="pt-32 pb-24 bg-[#F6F3ED] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
              <UtensilsCrossed className="w-4 h-4" />
              {t.gastronomyPage.eyebrow}
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#171513] leading-[1.08]">
              {t.gastronomyPage.title}
            </h1>
            <p className="text-base text-[#57524A] leading-relaxed">{t.gastronomyPage.desc}</p>
            <div className="pt-2">
              <Link
                to="/rezervasyon"
                className="h-12 px-7 rounded-full bg-[#B88A44] hover:bg-[#9E7332] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                {t.gastronomyPage.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[16/10]">
              <img
                src={MEDIA.gastronomy}
                alt={t.gastronomyPage.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Venues */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {diningVenues.map((venue) => (
            <article
              key={venue.name}
              className="p-7 rounded-3xl bg-white border border-[#171513]/8 shadow-sm flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-3">
                  <span className="font-semibold text-[#8F672B] uppercase tracking-wider">
                    {venue.type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#6D665C]">
                    <Clock className="w-3.5 h-3.5" /> {venue.hours}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#171513]">
                  {venue.name}
                </h2>
                <p className="mt-3 text-sm text-[#57524A] leading-relaxed">{venue.description}</p>
              </div>
              <ul className="pt-4 border-t border-[#171513]/8 space-y-2">
                {venue.highlights.map((h) => (
                  <li key={h} className="text-xs font-medium text-[#2E2A25] flex items-center gap-2">
                    <Leaf className="w-3.5 h-3.5 text-[#1B4D3E]" />
                    {h}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Sample Chef Menu */}
        <section className="rounded-3xl bg-[#141210] text-white p-8 sm:p-12 border border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AE6A]">
                <Sparkles className="w-3.5 h-3.5" />
                {t.gastronomyPage.menuEyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-2">
                {t.gastronomyPage.menuTitle}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#A39A8E] max-w-sm">
              {t.gastronomyPage.menuNote}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.gastronomyPage.tasting.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white/[0.04] border border-white/10"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AE6A]">
                  {item.course}
                </span>
                <h3 className="font-display text-2xl font-medium text-white mt-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B0A4] mt-2">{item.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
