import { Link } from "react-router-dom";
import { ShieldCheck, MapPin, Phone, Mail, Award, ArrowUpRight, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { LANGUAGES } from "../data/translations";
import { MEDIA } from "../data/resortData";

export function Footer() {
  const { lang, setLang, t } = useLanguage();

  return (
    <footer className="bg-[#141210] text-[#E6DFD3] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-12">
        {/* Top Direct Booking Guarantee Strip */}
        <div className="rounded-3xl bg-gradient-to-br from-[#1E1B18] to-[#171512] border border-white/10 p-8 md:p-10 mb-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AE6A]">
              <Sparkles className="w-3.5 h-3.5" />
              {t.footer.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3 leading-tight">
              {t.footer.ctaTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#B8B0A4] mt-3 leading-relaxed">
              {t.footer.ctaDesc}
            </p>
          </div>
          <Link
            to="/rezervasyon"
            className="h-14 px-8 rounded-full bg-[#B88A44] hover:bg-[#C99B52] text-white text-sm font-semibold inline-flex items-center gap-2.5 shrink-0 transition-colors shadow-lg shadow-[#B88A44]/20"
          >
            {t.footer.ctaButton}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Footer Columns — Dark Obsidian with bare high-contrast ivory & gold logo */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          <div className="space-y-4">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-block cursor-pointer"
              aria-label="Aurea Termal & Spa Sanctuary — Ana Sayfa"
              title="Ana Sayfa"
            >
              <img
                src={MEDIA.logoLight}
                alt="Aurea Termal & Spa Sanctuary"
                loading="lazy"
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#A39A8E] leading-relaxed">{t.footer.brandDesc}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-[#D4AE6A]">
                <Award className="w-3.5 h-3.5" /> {t.footer.badge1}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-[#6EE7B7]">
                <ShieldCheck className="w-3.5 h-3.5" /> {t.footer.badge2}
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AE6A] mb-5">
              {t.footer.colExplore}
            </h3>
            <ul className="space-y-3 text-sm text-[#B8B0A4]">
              <li><Link to="/odalar" className="hover:text-white transition-colors">{t.nav.rooms}</Link></li>
              <li><Link to="/termal-spa" className="hover:text-white transition-colors">{t.nav.spa}</Link></li>
              <li><Link to="/gastronomi" className="hover:text-white transition-colors">{t.nav.gastronomy}</Link></li>
              <li><Link to="/rezervasyon" className="hover:text-white transition-colors">{t.nav.directBooking}</Link></li>
              <li><Link to="/hakkimizda" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AE6A] mb-5">
              {t.footer.colPerks}
            </h3>
            <ul className="space-y-3 text-sm text-[#B8B0A4]">
              {t.footer.perksList.map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <span className="text-[#D4AE6A] mt-0.5">•</span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AE6A] mb-5">
              {t.footer.colContact}
            </h3>
            <ul className="space-y-4 text-sm text-[#B8B0A4]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AE6A] shrink-0 mt-1" />
                <span>{t.contactPage.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AE6A] shrink-0" />
                <a href="tel:+903860000000" className="hover:text-white transition-colors">
                  +90 (386) 000 00 00 (7/24)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4AE6A] shrink-0" />
                <a href="mailto:rezervasyon@aureatermal.com" className="hover:text-white transition-colors">
                  rezervasyon@aureatermal.com
                </a>
              </li>
            </ul>

            {/* Footer Language Pills */}
            <div className="mt-6 flex items-center gap-2">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    lang === item.code
                      ? "bg-[#B88A44] border-[#B88A44] text-white"
                      : "bg-white/5 border-white/10 text-[#B8B0A4] hover:text-white"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E867B]">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <div className="flex flex-wrap items-center gap-6">
            <span>{t.footer.ssl}</span>
            <span>{t.footer.privacy}</span>
            <span>{t.footer.licenseNo}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
