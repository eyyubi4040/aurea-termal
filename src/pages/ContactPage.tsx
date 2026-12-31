import React, { useState } from "react";
import { MapPin, Phone, Mail, Plane, Train, Car, MessageCircle, CheckCircle2, Send } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const DISTANCE_ICONS = [Plane, Train, Car];

export function ContactPage() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    topic: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pt-32 pb-24 bg-[#F6F3ED] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F672B]">
            {t.contactPage.eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#171513] mt-3 leading-[1.08]">
            {t.contactPage.title}
          </h1>
          <p className="mt-4 text-base text-[#57524A]">{t.contactPage.desc}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-[#141210] text-white space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#F3D89F]">
                {t.contactPage.cardTitle}
              </h2>
              <div className="space-y-4 text-sm text-[#D1C9BC]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AE6A] shrink-0 mt-0.5" />
                  <span>{t.contactPage.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#D4AE6A] shrink-0" />
                  <a href="tel:+903860000000" className="hover:text-white font-medium">
                    +90 (386) 000 00 00
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D4AE6A] shrink-0" />
                  <a href="mailto:rezervasyon@aureatermal.com" className="hover:text-white font-medium">
                    rezervasyon@aureatermal.com
                  </a>
                </div>
              </div>
              <a
                href={`https://wa.me/903860000000?text=${encodeURIComponent(t.footer.waPrefill)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full h-12 rounded-full bg-[#1B4D3E] hover:bg-[#153E32] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                {t.contactPage.whatsappBtn}
              </a>
            </div>

            <div className="p-7 rounded-3xl bg-white border border-[#171513]/8 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#171513]">
                {t.contactPage.distancesTitle}
              </h2>
              {t.contactPage.distances.map((d, idx) => {
                const Icon = DISTANCE_ICONS[idx];
                return (
                  <div key={d.label} className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#FAF8F4]">
                    <div className="w-10 h-10 rounded-xl bg-[#EDE7DC] text-[#8F672B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-sm text-[#171513] block">{d.label}</strong>
                      <span className="text-xs text-[#6D665C]">{d.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 p-7 sm:p-9 rounded-3xl bg-white border border-[#171513]/8 shadow-sm">
            {sent ? (
              <div role="status" className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#1B4D3E]/12 text-[#1B4D3E] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#171513]">
                  {t.contactPage.sentTitle}
                </h2>
                <p className="text-sm text-[#57524A] max-w-md mx-auto">
                  {t.contactPage.sentDesc} ({form.phone || form.email})
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="h-11 px-6 rounded-full bg-[#141210] text-white text-sm font-semibold cursor-pointer"
                >
                  {t.contactPage.sentNew}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-[#171513]">
                    {t.contactPage.formTitle}
                  </h2>
                  <p className="text-sm text-[#57524A] mt-1">{t.contactPage.formSub}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-sm font-medium text-[#171513] mb-1.5">
                      {t.contactPage.name}
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full h-12 px-4 rounded-xl border border-[#171513]/15 bg-[#FAF8F4]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-sm font-medium text-[#171513] mb-1.5">
                      {t.contactPage.phone}
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full h-12 px-4 rounded-xl border border-[#171513]/15 bg-[#FAF8F4]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-sm font-medium text-[#171513] mb-1.5">
                      {t.contactPage.email}
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full h-12 px-4 rounded-xl border border-[#171513]/15 bg-[#FAF8F4]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-topic" className="block text-sm font-medium text-[#171513] mb-1.5">
                      {t.contactPage.topic}
                    </label>
                    <select
                      id="c-topic"
                      value={form.topic || t.contactPage.topics[0]}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full h-12 px-4 rounded-xl border border-[#171513]/15 bg-[#FAF8F4]"
                    >
                      {t.contactPage.topics.map((topic) => (
                        <option key={topic} value={topic}>{topic}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-sm font-medium text-[#171513] mb-1.5">
                    {t.contactPage.message}
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t.contactPage.messagePlaceholder}
                    className="w-full p-4 rounded-xl border border-[#171513]/15 bg-[#FAF8F4]"
                  />
                </div>

                <button
                  type="submit"
                  className="h-13 px-8 rounded-full bg-[#B88A44] hover:bg-[#9E7332] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#B88A44]/20 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {t.contactPage.sendBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
