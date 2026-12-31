import { ChevronDown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function FaqAccordion() {
  const { t, faqs } = useLanguage();

  return (
    <section aria-labelledby="faq-section-heading" className="py-20 sm:py-24 bg-[#F6F3ED]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
            {t.faq.eyebrow}
          </span>
          <h2
            id="faq-section-heading"
            className="font-display text-4xl sm:text-5xl font-semibold text-[#171513] mt-3 leading-tight"
          >
            {t.faq.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#57524A]">{t.faq.subtitle}</p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="aurea-accordion group rounded-2xl bg-white border border-[#171513]/8 hover:border-[#B88A44]/40 transition-colors"
            >
              <summary className="flex items-center gap-3.5 px-6 py-5 text-base sm:text-lg font-medium text-[#171513] select-none">
                <ChevronDown
                  aria-hidden="true"
                  className="w-5 h-5 text-[#B88A44] shrink-0 transition-transform duration-200 -rotate-90 group-open:rotate-0"
                />
                <span>{item.question}</span>
              </summary>
              <div className="px-6 pb-6 pl-14 text-sm sm:text-base text-[#57524A] leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
