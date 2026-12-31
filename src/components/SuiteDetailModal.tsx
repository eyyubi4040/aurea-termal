import { Maximize2, Users, Thermometer, Eye, Check, ArrowRight, ShieldCheck } from "lucide-react";
import { NativeModal } from "./NativeModal";
import { type SuiteRoom } from "../data/resortData";
import { useLanguage } from "../context/LanguageContext";

interface SuiteDetailModalProps {
  suite: SuiteRoom | null;
  onClose: () => void;
  onBook: (suite: SuiteRoom) => void;
}

export function SuiteDetailModal({ suite, onClose, onBook }: SuiteDetailModalProps) {
  const { t, formatPrice } = useLanguage();

  return (
    <NativeModal
      open={Boolean(suite)}
      onClose={onClose}
      title={suite?.name ?? ""}
      subtitle={suite?.tagline}
      maxWidthClass="max-w-3xl"
    >
      {suite && (
        <div className="space-y-6">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#1E1B18]">
            <img
              src={suite.image}
              alt={suite.name}
              fetchPriority="low"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-white border border-[#171513]/8">
              <Maximize2 className="w-4 h-4 text-[#B88A44]" />
              <span className="block text-[11px] text-[#6D665C] mt-1">{t.suiteCard.area}</span>
              <span className="text-sm font-semibold text-[#171513]">{suite.areaSqm} m²</span>
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-[#171513]/8">
              <Users className="w-4 h-4 text-[#B88A44]" />
              <span className="block text-[11px] text-[#6D665C] mt-1">{t.suiteCard.capacity}</span>
              <span className="text-sm font-semibold text-[#171513]">
                {suite.maxGuests} {t.suiteCard.guests}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-[#171513]/8">
              <Thermometer className="w-4 h-4 text-[#B88A44]" />
              <span className="block text-[11px] text-[#6D665C] mt-1">{t.suiteCard.thermalWater}</span>
              <span className="text-sm font-semibold text-[#171513]">{suite.thermalTemp}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-[#171513]/8">
              <Eye className="w-4 h-4 text-[#B88A44]" />
              <span className="block text-[11px] text-[#6D665C] mt-1">{t.suiteCard.view}</span>
              <span className="text-sm font-semibold text-[#171513]">{suite.view}</span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#3D3831] leading-relaxed">{suite.description}</p>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#8F672B] mb-3">
              {t.suiteCard.amenitiesTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {suite.amenities.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#171513]/6 text-sm text-[#2E2A25]"
                >
                  <Check className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#141210] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-white/50 line-through tabular-nums">
                  OTA: {formatPrice(suite.otaNightlyPrice)}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1B4D3E] text-[#6EE7B7] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> {t.suiteCard.modalDiscount}
                </span>
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-[#F3D89F] tabular-nums">
                  {formatPrice(suite.directNightlyPrice)}
                </span>
                <span className="text-xs text-white/70">{t.suiteCard.modalPerNight}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBook(suite);
              }}
              className="w-full sm:w-auto h-12 px-6 rounded-full bg-[#B88A44] hover:bg-[#C99B52] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {t.suiteCard.modalCta}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </NativeModal>
  );
}
