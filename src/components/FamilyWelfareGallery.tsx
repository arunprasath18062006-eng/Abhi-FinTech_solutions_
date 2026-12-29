import type { Language } from "../data/licPlans";
import {
  CONTACT,
  FEATURED_GALLERY_BANNER,
  GALLERY_POSTERS,
  SITE_IMAGES,
} from "../data/siteData";
import { SafeImage } from "./SafeImage";

interface FamilyWelfareGalleryProps {
  lang: Language;
  scrollMarginTop: number;
  onOpenLightboxById: (id: string) => void;
}

export function FamilyWelfareGallery({
  lang,
  scrollMarginTop,
  onOpenLightboxById,
}: FamilyWelfareGalleryProps) {
  return (
    <section
      id="family-welfare-gallery"
      className="py-12 lg:py-16 bg-gradient-to-b from-[#064E3B]/90 via-[#047857]/85 to-[#065F46]/90 text-on-primary border-t border-secondary/40"
      style={{ scrollMarginTop }}
    >
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center flex flex-col items-center gap-4 mb-10">
          <span className="inline-block px-6 py-2 rounded-full bg-secondary border-2 border-white/80 font-[family-name:var(--font-tamil)] text-title-md sm:text-title-lg font-black text-[#062259] tracking-wide shadow-md">
            {lang === "ta"
              ? "LIC & குடும்பப் பாதுகாப்பு வழிகாட்டிகள்"
              : "LIC & Family Protection Guides"}
          </span>

          <h2 className="font-[family-name:var(--font-tamil)] text-headline-md sm:text-headline-lg lg:text-[2.65rem] font-black text-white leading-[1.3] tracking-normal text-balance drop-shadow-sm">
            {lang === "ta" ? (
              <strong>
                உங்கள் குடும்ப நலனுக்கான{" "}
                <span className="text-secondary">நிதித் திட்டமிடல்</span>
              </strong>
            ) : (
              <strong>
                Financial Planning for{" "}
                <span className="text-secondary">Your Family Welfare</span>
              </strong>
            )}
          </h2>

          <p className="font-[family-name:var(--font-tamil)] text-title-sm sm:text-title-md lg:text-[1.2rem] font-bold text-white/95 leading-[1.65] max-w-4xl text-pretty">
            {lang === "ta" ? (
              <strong>
                குழந்தைகள் கல்வி, குடும்பப் பாதுகாப்பு, சேமிப்பு மற்றும் ஓய்வூதியம் ஆகியவற்றிற்கான எளிய காட்சி வழிகாட்டிகள்.{" "}
                <span className="inline-block bg-primary/90 border border-secondary/50 text-secondary px-3 py-0.5 rounded-md font-extrabold shadow-sm">
                  முழு அளவில் பார்க்க எந்தப் படத்தையும் தட்டவும்.
                </span>
              </strong>
            ) : (
              <strong>
                Clear visual guides for child education, family protection, savings, and retirement.{" "}
                <span className="inline-block bg-primary/90 border border-secondary/50 text-secondary px-3 py-0.5 rounded-md font-extrabold shadow-sm">
                  Tap any image to view full size.
                </span>
              </strong>
            )}
          </p>
        </div>

        {/* Featured Wide Banner */}
        <div className="mb-8">
          <button
            type="button"
            onClick={() => onOpenLightboxById(FEATURED_GALLERY_BANNER.id)}
            className="card-interactive group w-full text-left rounded-xl overflow-hidden border border-outline-variant border-t-4 border-t-secondary bg-surface-container shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary"
          >
            <div className="relative overflow-hidden bg-surface-container-low">
              <SafeImage
                src={FEATURED_GALLERY_BANNER.src}
                alt={FEATURED_GALLERY_BANNER.alt}
                className="gallery-poster-img w-full h-auto block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center gap-1.5 opacity-20"
              >
                <SafeImage
                  src={SITE_IMAGES.advisorPortrait}
                  alt=""
                  className="w-20 h-20 rounded-full object-cover object-top border border-on-primary/50"
                />
                <span className="px-3 py-0.5 rounded bg-primary-container/80 text-on-primary font-label text-label-md tracking-widest tabular-nums">
                  {CONTACT.phoneRaw}
                </span>
              </div>
            </div>
            <div className="p-5 flex items-center justify-between gap-4 border-t border-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="self-start px-3 py-0.5 rounded-full bg-gold-tint text-on-gold-tint font-label text-label-sm uppercase tracking-wider">
                  {lang === "ta" ? "முழு குடும்பப் பார்வை" : "Complete Family Overview"}
                </span>
                <span className="font-title text-title-md text-primary font-bold">
                  {lang === "ta"
                    ? "LIC — இன்றே திட்டமிடுங்கள், நாளையை சிறப்பாக்குங்கள் - LIC திட்ட வகைகள்"
                    : "LIC — Plan Today, Live Better Tomorrow - Different types of LIC plans"}
                </span>
              </div>
              <span
                className="material-symbols-outlined text-on-surface-variant group-hover:text-primary shrink-0 text-headline-sm"
                aria-hidden="true"
              >
                zoom_in
              </span>
            </div>
          </button>
        </div>

        {/* 12 Visual Plan Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {GALLERY_POSTERS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onOpenLightboxById(card.id)}
              className={`card-interactive group w-full h-full text-left rounded-lg overflow-hidden border border-outline-variant border-t-4 ${card.topBorderClass} bg-surface-container shadow-sm flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary`}
            >
              <div className="relative flex-1 flex items-center justify-center overflow-hidden bg-surface-container-low min-h-[260px]">
                <SafeImage
                  src={card.src}
                  alt={card.alt}
                  fallbackLabel={card.title}
                  className="gallery-poster-img w-full h-auto max-h-[520px] object-contain block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center gap-1 opacity-20"
                >
                  <SafeImage
                    src={SITE_IMAGES.advisorPortrait}
                    alt=""
                    className="w-16 h-16 rounded-full object-cover object-top border border-on-primary/50"
                  />
                  <span className="px-2.5 py-0.5 rounded bg-primary-container/80 text-on-primary font-label text-label-sm tracking-widest tabular-nums">
                    {CONTACT.phoneRaw}
                  </span>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between gap-2 border-t border-outline-variant bg-surface-container">
                <span className="font-label text-label-md font-bold text-primary">
                  {card.title}
                </span>
                <span
                  className={`material-symbols-outlined ${card.iconColorClass} shrink-0 text-title-lg`}
                  aria-hidden="true"
                >
                  zoom_in
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
