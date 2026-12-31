import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { type SuiteRoom } from "../data/resortData";
import { SuiteCard } from "../components/SuiteCard";
import { SuiteDetailModal } from "../components/SuiteDetailModal";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";

const FILTER_IDS: ("all" | SuiteRoom["category"])[] = [
  "all",
  "termal-havuzlu",
  "villa",
  "panoramik",
  "aile",
];

export function RoomsPage() {
  const navigate = useNavigate();
  const { setSelectedSuiteId } = useBooking();
  const { t, suites } = useLanguage();
  const [filter, setFilter] = useState<"all" | SuiteRoom["category"]>("all");
  const [inspectSuite, setInspectSuite] = useState<SuiteRoom | null>(null);

  const visibleSuites = filter === "all" ? suites : suites.filter((s) => s.category === filter);

  const handleBook = (suite: SuiteRoom) => {
    setSelectedSuiteId(suite.id);
    navigate("/rezervasyon");
  };

  return (
    <div className="pt-32 pb-24 bg-[#F6F3ED] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1B4D3E]/10 text-[#1B4D3E] text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t.roomsPage.badge}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#171513] mt-4 leading-[1.08]">
            {t.roomsPage.title}
          </h1>
          <p className="mt-4 text-base text-[#57524A] leading-relaxed">{t.roomsPage.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 mb-10" role="group" aria-label={t.roomsPage.title}>
          {FILTER_IDS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={`h-11 px-5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                filter === id
                  ? "bg-[#141210] text-white shadow-md"
                  : "bg-white text-[#3D3831] border border-[#171513]/10 hover:border-[#B88A44]"
              }`}
            >
              {t.roomsPage.filters[id]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleSuites.map((suite) => (
            <SuiteCard
              key={suite.id}
              suite={suite}
              onInspect={setInspectSuite}
              onBook={handleBook}
            />
          ))}
        </div>
      </div>

      <SuiteDetailModal
        suite={inspectSuite}
        onClose={() => setInspectSuite(null)}
        onBook={handleBook}
      />
    </div>
  );
}
