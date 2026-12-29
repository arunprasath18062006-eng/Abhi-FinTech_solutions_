import { useEffect, useState } from "react";
import type { Language } from "../data/licPlans";
import {
  BUDGET_OPTIONS,
  CONTACT,
  GOAL_OPTIONS,
  HORIZON_OPTIONS,
  MODE_OPTIONS,
  TIME_SLOT_OPTIONS,
} from "../data/siteData";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface GoalPlannerSectionProps {
  lang: Language;
  scrollMarginTop: number;
}

interface SavedConsultation {
  name: string;
  mobile: string;
  slot: string;
  city: string;
  notes: string;
  goals: string[];
  horizon: string;
  budget: string;
  mode: string;
  submittedAt: string;
}

const STORAGE_KEY = "abhi_fintech_consultation_v1";

export function GoalPlannerSection({ lang, scrollMarginTop }: GoalPlannerSectionProps) {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([
    "Child Higher Education",
  ]);
  const [selectedHorizon, setSelectedHorizon] = useState<string>("15 – 20+ Years");
  const [selectedBudget, setSelectedBudget] = useState<string>("₹25,000+ / mo");
  const [selectedMode, setSelectedMode] = useState<string>("Direct Visit (Madurai)");

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [slot, setSlot] = useState(TIME_SLOT_OPTIONS[0].value);
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState(false);
  const [submitted, setSubmitted] = useState<SavedConsultation | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SavedConsultation;
      if (parsed && parsed.name && parsed.mobile) {
        setSelectedGoals(Array.isArray(parsed.goals) ? parsed.goals : ["Child Higher Education"]);
        setSelectedHorizon(parsed.horizon || "15 – 20+ Years");
        setSelectedBudget(parsed.budget || "₹25,000+ / mo");
        setSelectedMode(parsed.mode || "Direct Visit (Madurai)");
      }
    } catch {
      // Ignore invalid localStorage payload
    }
  }, []);

  const toggleGoal = (goalId: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId) ? prev.filter((g) => g !== goalId) : [...prev, goalId]
    );
  };

  const goalSummaryText = selectedGoals.length
    ? selectedGoals
        .map((id) => {
          const found = GOAL_OPTIONS.find((g) => g.id === id);
          if (!found) return id;
          return lang === "ta" ? found.summaryTa : found.summaryEn;
        })
        .join(", ")
    : lang === "ta"
      ? "பொது ஆலோசனை"
      : "General Advisory";

  const horizonSummaryText = (() => {
    const found = HORIZON_OPTIONS.find((h) => h.id === selectedHorizon);
    return found ? (lang === "ta" ? found.summaryTa : found.summaryEn) : selectedHorizon;
  })();

  const budgetSummaryText = (() => {
    const found = BUDGET_OPTIONS.find((b) => b.id === selectedBudget);
    return found ? (lang === "ta" ? found.summaryTa : found.summaryEn) : selectedBudget;
  })();

  const modeSummaryText = (() => {
    const found = MODE_OPTIONS.find((m) => m.id === selectedMode);
    return found ? (lang === "ta" ? found.summaryTa : found.summaryEn) : selectedMode;
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = name.trim();
    const cleanedMobile = mobile.trim().replace(/\D/g, "");
    if (!cleanedName || !/^\d{10}$/.test(cleanedMobile)) {
      setError(true);
      return;
    }
    setError(false);
    const payload: SavedConsultation = {
      name: cleanedName,
      mobile: cleanedMobile,
      slot,
      city: city.trim(),
      notes: notes.trim(),
      goals: selectedGoals,
      horizon: selectedHorizon,
      budget: selectedBudget,
      mode: selectedMode,
      submittedAt: new Date().toISOString(),
    };
    setSubmitted(payload);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleReset = () => {
    setName("");
    setMobile("");
    setSlot(TIME_SLOT_OPTIONS[0].value);
    setCity("");
    setNotes("");
    setError(false);
    setSubmitted(null);
  };

  const whatsappShareText = submitted
    ? encodeURIComponent(
        `Hello M. Chandran, I booked a consultation.\nName: ${submitted.name}\nMobile: ${submitted.mobile}\nGoals: ${goalSummaryText}\nHorizon: ${horizonSummaryText}\nBudget: ${budgetSummaryText}\nMode: ${modeSummaryText}\nTime: ${submitted.slot}${submitted.city ? `\nCity: ${submitted.city}` : ""}${submitted.notes ? `\nNotes: ${submitted.notes}` : ""}`
      )
    : "";

  return (
    <section
      id="goal-planner"
      className="py-10 lg:py-14 bg-gradient-to-b from-[#EA580C]/85 via-[#C2410C]/80 to-[#9A3412]/85"
      style={{ scrollMarginTop }}
    >
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* Step 1: Goals */}
        <div className="w-full bg-surface-container border border-outline-variant rounded-xl p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col items-center text-center gap-7">
          <div className="w-full flex flex-col items-center text-center gap-2">
            <span className="font-label text-title-md font-extrabold text-on-gold-tint uppercase tracking-wider">
              {lang === "ta" ? "படி 1 / 3" : "Step 1 of 3"}
            </span>
            <h2 className="font-headline text-headline-md sm:text-headline-lg font-extrabold text-primary leading-snug">
              {lang === "ta"
                ? "வாடிக்கையாளர் தேவை — உங்கள் குடும்ப இலக்குகள் என்ன?"
                : "Customer Requirement — What Goals Are You Planning For?"}
            </h2>
            <p className="font-headline text-title-md sm:text-title-lg font-bold text-on-surface-variant leading-snug">
              {lang === "ta"
                ? "உங்கள் குடும்பத்தின் எதிர்கால இலக்குகளைத் தேர்ந்தெடுக்கவும்"
                : "Select the family milestones you want to plan and protect"}
            </p>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
            {GOAL_OPTIONS.map((goal) => {
              const active = selectedGoals.includes(goal.id);
              return (
                <button
                  key={goal.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleGoal(goal.id)}
                  className={`w-full h-full min-h-[140px] text-center p-6 sm:p-7 rounded-xl flex flex-col items-center justify-center gap-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? "border-2 border-primary bg-navy-tint text-primary"
                      : "border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary"
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-headline-md shrink-0 ${
                      active ? "text-primary" : "text-on-surface-variant"
                    }`}
                    aria-hidden="true"
                  >
                    {active ? "check_circle" : "add_circle_outline"}
                  </span>
                  <span className="font-body text-title-lg sm:text-[1.25rem] font-extrabold leading-snug">
                    {lang === "ta" ? goal.labelTa : goal.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Horizon & Savings Comfort */}
        <div className="w-full bg-surface-container border border-outline-variant rounded-xl p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col items-center text-center gap-7">
          <div className="w-full flex flex-col items-center text-center gap-2">
            <span className="font-label text-title-md font-extrabold text-on-gold-tint uppercase tracking-wider">
              {lang === "ta" ? "படி 2 / 3" : "Step 2 of 3"}
            </span>
            <h2 className="font-headline text-headline-md sm:text-headline-lg font-extrabold text-primary leading-snug">
              {lang === "ta"
                ? "கால அளவு மற்றும் மாதாந்திர சேமிப்பு வசதி"
                : "Timeline & Monthly Savings Comfort"}
            </h2>
          </div>

          <div className="w-full flex flex-col items-center gap-3.5">
            <span className="font-label text-title-lg sm:text-headline-sm font-extrabold text-primary leading-snug">
              {lang === "ta" ? "இலக்கு கால அளவு" : "Target Goal Horizon"}
            </span>
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
              {HORIZON_OPTIONS.map((option) => {
                const active = selectedHorizon === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedHorizon(option.id)}
                    className={`w-full min-h-[72px] px-5 py-4 sm:py-5 rounded-xl font-label text-title-lg font-extrabold transition-colors text-center flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      active
                        ? "border border-primary bg-primary text-on-primary"
                        : "border border-outline-variant bg-surface-container-low text-primary hover:border-primary"
                    }`}
                  >
                    {lang === "ta" ? option.labelTa : option.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="w-full flex flex-col items-center gap-3.5">
            <span className="font-label text-title-lg sm:text-headline-sm font-extrabold text-primary leading-snug">
              {lang === "ta"
                ? "வசதியான மாதாந்திர ஒதுக்கீடு"
                : "Comfortable Monthly Allocation"}
            </span>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {BUDGET_OPTIONS.map((option) => {
                const active = selectedBudget === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedBudget(option.id)}
                    className={`w-full min-h-[72px] px-3 sm:px-4 py-4 sm:py-5 rounded-xl font-label text-title-md xl:text-title-lg font-extrabold transition-colors tabular-nums text-center flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      active
                        ? "border border-primary bg-primary text-on-primary"
                        : "border border-outline-variant bg-surface-container-low text-primary hover:border-primary"
                    }`}
                  >
                    {lang === "ta" ? option.labelTa : option.labelEn}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 3: Consultation Mode & Form / Confirmation */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-8" noValidate>
            <div className="w-full bg-surface-container border border-outline-variant rounded-xl p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col items-center text-center gap-7">
              <div className="w-full flex flex-col items-center text-center gap-2">
                <span className="font-label text-title-md font-extrabold text-on-gold-tint uppercase tracking-wider">
                  {lang === "ta" ? "படி 3 / 3" : "Step 3 of 3"}
                </span>
                <h2 className="font-headline text-headline-md sm:text-headline-lg font-extrabold text-primary leading-snug">
                  {lang === "ta"
                    ? "ஆலோசனை முறை மற்றும் விவரங்களைத் தேர்ந்தெடுக்கவும்"
                    : "Choose Consultation Mode & Details"}
                </h2>
              </div>

              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {MODE_OPTIONS.map((option) => {
                  const active = selectedMode === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedMode(option.id)}
                      className={`w-full min-h-[76px] px-4 py-5 rounded-xl font-[family-name:var(--font-tamil)] text-title-md xl:text-title-lg font-extrabold flex items-center justify-center gap-2.5 transition-colors text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        active
                          ? "border border-primary bg-primary text-on-primary"
                          : "border border-outline-variant bg-surface-container-low text-primary hover:border-primary"
                      }`}
                    >
                      <span className="material-symbols-outlined text-headline-sm shrink-0" aria-hidden="true">
                        {option.icon}
                      </span>
                      <span>{lang === "ta" ? option.labelTa : option.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <label className="w-full flex flex-col items-center text-center gap-2.5">
                  <span className="font-[family-name:var(--font-tamil)] text-title-md sm:text-title-lg font-extrabold text-primary">
                    {lang === "ta" ? "முழுப் பெயர் *" : "Full Name *"}
                  </span>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError(false);
                    }}
                    placeholder={lang === "ta" ? "உங்கள் முழுப் பெயர்" : "Your full name"}
                    required
                    className="w-full min-h-[60px] rounded-xl border border-outline-variant bg-surface-container-low py-4 px-5 font-[family-name:var(--font-tamil)] text-title-md font-semibold text-on-surface text-center focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none"
                  />
                </label>

                <label className="w-full flex flex-col items-center text-center gap-2.5">
                  <span className="font-[family-name:var(--font-tamil)] text-title-md sm:text-title-lg font-extrabold text-primary">
                    {lang === "ta"
                      ? "10 இலக்க மொபைல் எண் *"
                      : "10-Digit Mobile Number *"}
                  </span>
                  <input
                    id="c-mobile"
                    type="tel"
                    inputMode="numeric"
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value);
                      if (error) setError(false);
                    }}
                    placeholder={lang === "ta" ? "உதா: 98944 61855" : "e.g. 98944 61855"}
                    required
                    className="w-full min-h-[60px] rounded-xl border border-outline-variant bg-surface-container-low py-4 px-5 font-[family-name:var(--font-tamil)] text-title-md font-semibold text-on-surface text-center focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none tabular-nums"
                  />
                </label>

                <label className="w-full flex flex-col items-center text-center gap-2.5">
                  <span className="font-[family-name:var(--font-tamil)] text-title-md sm:text-title-lg font-extrabold text-primary">
                    {lang === "ta" ? "விருப்பமான நேரம்" : "Preferred Time Slot"}
                  </span>
                  <select
                    id="c-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full min-h-[60px] rounded-xl border border-outline-variant bg-surface-container-low py-4 px-5 font-[family-name:var(--font-tamil)] text-title-md font-semibold text-on-surface text-center focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none"
                  >
                    {TIME_SLOT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {lang === "ta" ? opt.labelTa : opt.labelEn}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="w-full flex flex-col items-center text-center gap-2.5">
                  <span className="font-[family-name:var(--font-tamil)] text-title-md sm:text-title-lg font-extrabold text-primary">
                    {lang === "ta" ? "ஊர் / பகுதி" : "City / Area"}
                  </span>
                  <input
                    id="c-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={lang === "ta" ? "உதா: மதுரை" : "e.g. Madurai"}
                    className="w-full min-h-[60px] rounded-xl border border-outline-variant bg-surface-container-low py-4 px-5 font-[family-name:var(--font-tamil)] text-title-md font-semibold text-on-surface text-center focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none"
                  />
                </label>
              </div>

              <label className="w-full flex flex-col items-center text-center gap-2.5">
                <span className="font-[family-name:var(--font-tamil)] text-title-md sm:text-title-lg font-extrabold text-primary">
                  {lang === "ta"
                    ? "குடும்ப விவரங்கள் (விருப்பப்பட்டால்)"
                    : "Family Details (Optional)"}
                </span>
                <textarea
                  id="c-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === "ta"
                      ? "குழந்தையின் வயது, தற்போதைய பாலிசிகள் அல்லது உங்கள் கேள்விகளைக் குறிப்பிடவும்..."
                      : "Share child age, existing policies, or any questions..."
                  }
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-low py-4 px-5 font-[family-name:var(--font-tamil)] text-title-md font-semibold text-on-surface text-center focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none"
                />
              </label>

              {error && (
                <p
                  role="alert"
                  className="text-body-md text-error font-semibold text-center"
                >
                  {lang === "ta"
                    ? "தயவுசெய்து உங்கள் முழுப் பெயர் மற்றும் சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்."
                    : "Please enter your full name and a valid 10-digit mobile number."}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-5 sm:py-6 rounded-xl bg-secondary text-on-secondary font-label hover:bg-accent transition-colors shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary"
              >
                <span className="font-label text-title-lg sm:text-headline-sm font-extrabold">
                  {lang === "ta"
                    ? "ஆலோசனை கோரிக்கையை உறுதிப்படுத்தவும்"
                    : "Confirm Consultation Request"}
                </span>
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>
        ) : (
          <div
            id="consult-success"
            className="w-full bg-surface-container border-2 border-success/40 rounded-xl p-8 shadow-md flex flex-col items-center text-center gap-5"
          >
            <div className="w-14 h-14 rounded-full bg-success/10 text-success flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                check_circle
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-primary">
              {lang === "ta"
                ? "உங்கள் ஆலோசனை கோரிக்கை பதிவு செய்யப்பட்டது"
                : "Your Consultation Request Is Recorded"}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
              {lang === "ta"
                ? `நன்றி ${submitted.name}! M. சந்திரன் உங்கள் இலக்குகளைப் பரிசீலித்து, விருப்பமான நேரத்தில் (${submitted.slot}) உங்களைத் தொடர்புகொண்டு பொருத்தமான LIC மற்றும் Star Health திட்டங்களை விளக்குவார்.`
                : `Thank you, ${submitted.name}! Chandran will review your selected goals and reach out during your preferred time slot (${submitted.slot}) to walk through suitable LIC and Star Health options.`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`${CONTACT.whatsappUrl}?text=${whatsappShareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald text-on-emerald font-label text-label-md font-bold hover:bg-success transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0 fill-current" />
                <span>
                  {lang === "ta" ? "வாட்ஸ்அப்பில் அனுப்பவும்" : "Send Summary via WhatsApp"}
                </span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded-lg border border-primary text-primary font-label text-label-md font-bold hover:bg-navy-tint transition-colors cursor-pointer"
              >
                {lang === "ta"
                  ? "மற்றொரு ஆலோசனையைத் திட்டமிடவும்"
                  : "Plan Another Consultation"}
              </button>
            </div>
          </div>
        )}

        {/* Live Consultation Summary */}
        <div className="w-full bg-surface-container border border-outline-variant text-on-surface rounded-xl p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col items-center text-center gap-7">
          <div className="w-full flex flex-col items-center text-center gap-2 border-b border-outline-variant pb-5">
            <div className="inline-flex items-center justify-center gap-2.5">
              <span
                className="material-symbols-outlined text-on-gold-tint text-headline-md shrink-0"
                aria-hidden="true"
              >
                assignment
              </span>
              <span className="font-[family-name:var(--font-tamil)] text-title-md sm:text-title-lg font-extrabold text-on-gold-tint tracking-wider">
                {lang === "ta" ? "நேரடி ஆலோசனைச் சுருக்கம்" : "Live Consultation Summary"}
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-tamil)] text-headline-md sm:text-headline-lg font-extrabold text-primary leading-snug">
              {lang === "ta" ? "உங்கள் இலக்குச் சுருக்கம்" : "Your Goal Summary"}
            </h3>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 sm:p-6 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col items-center justify-center text-center">
              <span className="font-[family-name:var(--font-tamil)] text-title-md font-bold text-on-surface-variant">
                {lang === "ta" ? "தேர்ந்தெடுக்கப்பட்ட இலக்குகள்" : "Selected Goals"}
              </span>
              <p className="font-[family-name:var(--font-tamil)] text-title-lg sm:text-headline-sm font-extrabold text-on-gold-tint mt-2 leading-snug">
                {goalSummaryText}
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col items-center justify-center text-center">
              <span className="font-[family-name:var(--font-tamil)] text-title-md font-bold text-on-surface-variant">
                {lang === "ta" ? "இலக்கு காலம்" : "Target Horizon"}
              </span>
              <p className="font-[family-name:var(--font-tamil)] text-title-lg sm:text-headline-sm font-extrabold text-primary mt-2 tabular-nums leading-snug">
                {horizonSummaryText}
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col items-center justify-center text-center">
              <span className="font-[family-name:var(--font-tamil)] text-title-md font-bold text-on-surface-variant">
                {lang === "ta" ? "மாதாந்திர சேமிப்பு" : "Monthly Budget"}
              </span>
              <p className="font-[family-name:var(--font-tamil)] text-title-lg sm:text-headline-sm font-extrabold text-primary mt-2 tabular-nums leading-snug">
                {budgetSummaryText}
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col items-center justify-center text-center">
              <span className="font-[family-name:var(--font-tamil)] text-title-md font-bold text-on-surface-variant">
                {lang === "ta" ? "ஆலோசனை முறை" : "Consultation Mode"}
              </span>
              <p className="font-[family-name:var(--font-tamil)] text-title-lg sm:text-headline-sm font-extrabold text-primary mt-2 leading-snug">
                {modeSummaryText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
