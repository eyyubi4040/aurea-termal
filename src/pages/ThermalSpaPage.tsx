import { useNavigate } from "react-router-dom";
import { Droplets, Thermometer, ShieldCheck, Sparkles, Clock, ArrowRight, Check } from "lucide-react";
import { MEDIA } from "../data/resortData";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";

export function ThermalSpaPage() {
  const navigate = useNavigate();
  const { toggleAddOn, selectedAddOnIds } = useBooking();
  const { t, minerals, spaRituals, formatPrice } = useLanguage();

  const handleAddSpaAndBook = (addonId: string) => {
    if (!selectedAddOnIds.includes(addonId)) {
      toggleAddOn(addonId);
    }
    navigate("/rezervasyon");
  };

  return (
    <div className="pt-32 pb-24 bg-[#F6F3ED] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
              <Droplets className="w-4 h-4" />
              {t.spaPage.eyebrow}
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#171513] leading-[1.08]">
              {t.spaPage.title}
            </h1>
            <p className="text-base text-[#57524A] leading-relaxed">{t.spaPage.desc}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#171513]/10 text-xs font-semibold text-[#171513]">
                <Thermometer className="w-4 h-4 text-[#B88A44]" /> {t.spaPage.tempBadge}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#171513]/10 text-xs font-semibold text-[#1B4D3E]">
                <ShieldCheck className="w-4 h-4 text-[#1B4D3E]" /> {t.spaPage.licenseBadge}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-lg">
              <img src={MEDIA.spaHamam} alt="Aurea Marble Turkish Hamam" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-3xl overflow-hidden aspect-[4/5] mt-8 shadow-lg">
              <img src={MEDIA.mineralWater} alt="Pure Thermal Mineral Spring" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Mineral Chemistry Breakdown */}
        <section className="rounded-3xl bg-[#141210] text-white p-8 sm:p-12 border border-white/10">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AE6A]">
              {t.spaPage.mineralEyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-2">
              {t.spaPage.mineralTitle}
            </h2>
            <p className="text-sm text-[#B8B0A4] mt-3">{t.spaPage.mineralDesc}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {minerals.map((m) => (
              <div
                key={m.symbol}
                className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-sm font-semibold text-[#D4AE6A]">{m.symbol}</span>
                    <h3 className="font-sans text-lg font-semibold text-white mt-0.5">{m.name}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-[#F3D89F] tabular-nums">{m.value}</span>
                    <span className="block text-xs text-white/60">{m.unit}</span>
                  </div>
                </div>
                <p className="text-xs text-[#B8B0A4] leading-relaxed">{m.benefit}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Thermal Zones */}
        <section>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
              {t.spaPage.zonesEyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#171513] mt-2">
              {t.spaPage.zonesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.spaPage.zones.map((zone) => (
              <div
                key={zone.title}
                className="p-7 rounded-3xl bg-white border border-[#171513]/8 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#EDE7DC] text-[#8F672B] text-xs font-semibold">
                      {zone.temp}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#6D665C]">
                      <Clock className="w-3.5 h-3.5" /> {zone.hours}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#171513]">{zone.title}</h3>
                  <p className="mt-2 text-sm text-[#57524A] leading-relaxed">{zone.description}</p>
                </div>
                <div className="pt-3 border-t border-[#171513]/8 text-xs font-medium text-[#1B4D3E] inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" /> {t.spaPage.zoneIncluded}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Spa Rituals Menu */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-32">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
                <Sparkles className="w-3.5 h-3.5" />
                {t.spaPage.ritualsEyebrow}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#171513] leading-tight">
                {t.spaPage.ritualsTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#57524A] leading-relaxed">
                {t.spaPage.ritualsDesc}
              </p>
              <div className="rounded-3xl overflow-hidden aspect-[16/10] shadow-md">
                <img
                  src={MEDIA.spaRitual}
                  alt={t.spaPage.ritualsTitle}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {spaRituals.map((ritual, idx) => (
                <div
                  key={ritual.name}
                  className="p-6 sm:p-7 rounded-3xl bg-white border border-[#171513]/8 hover:border-[#B88A44]/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                >
                  <div className="space-y-2 max-w-lg">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#141210] text-[#F3D89F] text-[11px] font-semibold">
                        {ritual.tag}
                      </span>
                      <span className="text-xs text-[#6D665C] font-medium">{ritual.duration}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#171513]">
                      {ritual.name}
                    </h3>
                    <p className="text-sm text-[#57524A] leading-relaxed">{ritual.description}</p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                    <span className="text-2xl font-bold text-[#171513] tabular-nums">
                      {formatPrice(ritual.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleAddSpaAndBook(idx === 1 ? "private-hamam" : "volcanic-stone-massage")
                      }
                      className="h-11 px-5 rounded-full bg-[#141210] hover:bg-[#B88A44] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {t.spaPage.addToStay}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
