import { useState } from "react";
import {
  LIC_FILTER_TABS,
  LIC_PLANS,
  type Language,
  type LicCategory,
  type LicPlan,
} from "../data/licPlans";

interface LicPlansSectionProps {
  lang: Language;
  scrollMarginTop: number;
}

const BORDER_COLOR_CLASSES: Record<LicPlan["borderColor"], string> = {
  secondary: "border-t-secondary",
  indigo: "border-t-indigo",
  coral: "border-t-coral",
  emerald: "border-t-emerald",
  primary: "border-t-primary",
  azure: "border-t-azure",
};

export function LicPlansSection({ lang, scrollMarginTop }: LicPlansSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<LicCategory>("all");

  const visiblePlans =
    selectedCategory === "all"
      ? LIC_PLANS
      : LIC_PLANS.filter((plan) => plan.cat === selectedCategory);

  const row1Tabs = LIC_FILTER_TABS.filter((tab) => tab.row === 1);
  const row2Tabs = LIC_FILTER_TABS.filter((tab) => tab.row === 2);

  return (
    <section
      id="lic-plans"
      className="pt-3 pb-12 lg:pb-16 bg-gradient-to-b from-[#FEF9C3]/60 via-[#FEF08A]/35 to-[#FEF9C3]/55 border-b border-outline-variant"
      style={{ scrollMarginTop }}
    >
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full bg-surface-container border-2 border-secondary/60 rounded-2xl px-6 py-4 shadow-sm flex items-center justify-center text-center mb-4">
          <h2 className="font-headline text-headline-md sm:text-headline-lg font-extrabold text-primary leading-snug tracking-wide flex items-center justify-center gap-3 text-center">
            <span
              className="hidden sm:inline-block w-8 h-1 bg-secondary rounded-full"
              aria-hidden="true"
            />
            <span>
              {lang === "ta"
                ? "ஒவ்வொரு குடும்ப இலக்கிற்கும் அனைத்து LIC திட்டங்கள்"
                : "All LIC Plans for Every Family Goal"}
            </span>
          </h2>
        </div>

        {/* Category Filter Tabs (2 Justified Rows) */}
        <div
          className="w-full flex flex-col gap-2.5 bg-surface-container border border-outline-variant rounded-2xl p-2.5 shadow-sm mb-8"
          role="tablist"
          aria-label="Filter LIC plans by category"
        >
          <div className="w-full flex flex-wrap lg:flex-nowrap items-center gap-2">
            {row1Tabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`flex-1 px-4 py-3 rounded-xl font-label text-title-md lg:text-[1.05rem] transition-colors whitespace-nowrap text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? "bg-primary text-on-primary font-extrabold shadow-sm"
                      : "border border-outline-variant bg-surface-container text-primary font-bold hover:border-primary"
                  }`}
                >
                  {lang === "ta" ? tab.labelTa : tab.labelEn}
                </button>
              );
            })}
          </div>
          <div className="w-full flex flex-wrap lg:flex-nowrap items-center gap-2">
            {row2Tabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`flex-1 px-4 py-3 rounded-xl font-label text-title-md lg:text-[1.05rem] transition-colors whitespace-nowrap text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? "bg-primary text-on-primary font-extrabold shadow-sm"
                      : "border border-outline-variant bg-surface-container text-primary font-bold hover:border-primary"
                  }`}
                >
                  {lang === "ta" ? tab.labelTa : tab.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* LIC Plans Grid (39 Plans) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 auto-rows-fr items-stretch">
          {visiblePlans.map((plan) => {
            const segments = lang === "ta" ? plan.ta : plan.en;
            return (
              <article
                key={plan.id}
                className={`bg-surface-container border border-outline-variant border-t-4 ${BORDER_COLOR_CLASSES[plan.borderColor]} rounded-xl p-5 shadow-sm flex flex-col justify-start gap-2.5 h-full min-h-[136px] transition-shadow hover:shadow-md`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={plan.badgeClass}>
                      {lang === "ta" ? plan.badgeTa : plan.badgeEn}
                    </span>
                  </div>
                  <p className="font-body text-title-md sm:text-[1.08rem] font-semibold text-on-surface leading-relaxed">
                    {segments.map((seg, i) =>
                      seg.bold ? (
                        <strong
                          key={i}
                          className={
                            seg.highlight
                              ? `font-extrabold text-primary ${plan.highlightClass} px-1.5 py-0.5 rounded`
                              : "font-extrabold text-primary"
                          }
                        >
                          {seg.text}
                        </strong>
                      ) : (
                        <span key={i}>{seg.text}</span>
                      )
                    )}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
