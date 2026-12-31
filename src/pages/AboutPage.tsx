import { Link } from "react-router-dom";
import { Award, Leaf, Droplets, ShieldCheck, ArrowRight } from "lucide-react";
import { MEDIA } from "../data/resortData";
import { useLanguage } from "../context/LanguageContext";

const PILLAR_ICONS = [Droplets, Leaf, Award, ShieldCheck];

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 pb-24 bg-[#F6F3ED] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
            {t.aboutPage.eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#171513] mt-3 leading-[1.08]">
            {t.aboutPage.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#57524A] leading-relaxed">
            {t.aboutPage.desc}
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden aspect-[21/9] shadow-2xl border border-[#171513]/10">
          <img src={MEDIA.heroPool} alt={t.aboutPage.title} className="w-full h-full object-cover" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.aboutPage.pillars.map((p, idx) => {
            const Icon = PILLAR_ICONS[idx];
            return (
              <div key={p.title} className="p-7 rounded-3xl bg-white border border-[#171513]/8 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-[#141210] text-[#D4AE6A] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#171513]">{p.title}</h2>
                <p className="mt-2.5 text-sm text-[#57524A] leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl bg-[#141210] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              {t.aboutPage.ctaTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#B8B0A4] mt-3">{t.aboutPage.ctaDesc}</p>
          </div>
          <Link
            to="/rezervasyon"
            className="h-13 px-8 rounded-full bg-[#B88A44] hover:bg-[#C99B52] text-white text-sm font-semibold inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            {t.aboutPage.ctaButton}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
