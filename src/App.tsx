import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { BookingProvider } from "./context/BookingContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { RoomsPage } from "./pages/RoomsPage";
import { ThermalSpaPage } from "./pages/ThermalSpaPage";
import { GastronomyPage } from "./pages/GastronomyPage";
import { BookingPage } from "./pages/BookingPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3ED] text-[#171513]">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/odalar" element={<RoomsPage />} />
          <Route path="/termal-spa" element={<ThermalSpaPage />} />
          <Route path="/gastronomi" element={<GastronomyPage />} />
          <Route path="/rezervasyon" element={<BookingPage />} />
          <Route path="/hakkimizda" element={<AboutPage />} />
          <Route path="/iletisim" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />

      <a
        href={`https://wa.me/903860000000?text=${encodeURIComponent(t.footer.waPrefill)}`}
        target="_blank"
        rel="noreferrer"
        aria-label={t.footer.floatingConcierge}
        className="fixed bottom-5 right-5 z-30 h-12 px-4 rounded-full bg-[#1B4D3E] hover:bg-[#153E32] text-white text-xs font-semibold inline-flex items-center gap-2 shadow-xl shadow-black/25 border border-white/15 transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="w-4 h-4 text-[#6EE7B7]" />
        <span className="hidden sm:inline">{t.footer.floatingConcierge}</span>
      </a>
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <BookingProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AppShell />
        </BrowserRouter>
      </BookingProvider>
    </LanguageProvider>
  );
}

export default App;
