import { useCallback, useEffect, useState } from "react";
import { FamilyWelfareGallery } from "./components/FamilyWelfareGallery";
import { GoalPlannerSection } from "./components/GoalPlannerSection";
import { HeroSection } from "./components/HeroSection";
import { LaptechSection } from "./components/LaptechSection";
import { LicPlansSection } from "./components/LicPlansSection";
import { LightboxModal } from "./components/LightboxModal";
import { SiteHeader } from "./components/SiteHeader";
import { SupportSection } from "./components/SupportSection";
import { ContactFooter } from "./components/ContactFooter";
import type { Language } from "./data/licPlans";
import { ALL_LIGHTBOX_ITEMS, NAV_ITEMS } from "./data/siteData";

const LANG_STORAGE_KEY = "abhi_fintech_lang_v1";

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === "en" ? "en" : "ta";
    } catch {
      return "ta";
    }
  });
  const [headerHeight, setHeaderHeight] = useState(184);
  const [activeSection, setActiveSection] = useState("#home-hero");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + headerHeight + 80;
      let current = NAV_ITEMS[0].href;
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href) as HTMLElement | null;
        if (el && el.offsetTop <= scrollY) {
          current = item.href;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headerHeight]);

  const handleNavigate = useCallback(
    (href: string) => {
      const target = document.querySelector(href);
      if (!target) return;
      setActiveSection(href);
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    },
    [headerHeight]
  );

  const handleOpenLightboxById = useCallback((id: string) => {
    const idx = ALL_LIGHTBOX_ITEMS.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body antialiased overflow-x-clip">
      <SiteHeader
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onHeaderHeightChange={setHeaderHeight}
      />

      <div aria-hidden="true" style={{ height: headerHeight }} />

      <main>
        <HeroSection
          lang={lang}
          scrollMarginTop={headerHeight}
          onOpenLightboxById={handleOpenLightboxById}
        />

        <FamilyWelfareGallery
          lang={lang}
          scrollMarginTop={headerHeight}
          onOpenLightboxById={handleOpenLightboxById}
        />

        <LicPlansSection lang={lang} scrollMarginTop={headerHeight} />

        <GoalPlannerSection lang={lang} scrollMarginTop={headerHeight} />

        <LaptechSection
          lang={lang}
          scrollMarginTop={headerHeight}
          onOpenLightboxById={handleOpenLightboxById}
        />

        <SupportSection
          lang={lang}
          scrollMarginTop={headerHeight}
          onOpenLightboxById={handleOpenLightboxById}
        />
      </main>

      <ContactFooter lang={lang} scrollMarginTop={headerHeight} />

      <LightboxModal
        items={ALL_LIGHTBOX_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
