export interface LightboxItem {
  id: string;
  src: string;
  caption: string;
}

export interface GalleryCard {
  id: string;
  src: string;
  alt: string;
  lightboxCaption: string;
  title: string;
  topBorderClass: string;
  iconColorClass: string;
}

export interface GoalOption {
  id: string;
  labelTa: string;
  labelEn: string;
  summaryTa: string;
  summaryEn: string;
}

export interface ChoiceOption {
  id: string;
  labelTa: string;
  labelEn: string;
  summaryTa: string;
  summaryEn: string;
  icon?: string;
}

export interface NavItem {
  href: string;
  labelTa: string;
  labelEn: string;
}

export const SITE_IMAGES = {
  logo: "https://lh3.googleusercontent.com/aida/ALJJyrANNQdLQvvhb_UX78Z-G1Z7bh92vI_Mos3kMI7RLIccgEyQMWbuVrpk2cdGLnu785cEIdaoAHI5wHWTCaU04TyCooN128I3qK7jW5PHajMgxuWJpfgYd64fHKuTveGjt-fLxBAeF31lcIIOVbx7m7dVoyYEEbK7fMZxzfAeuoChtltE2JB06m5i8gnE40JpG8zcaztgzyTgbJzvQWhrfjMFmPreUKZSubt4T6yVzrAqk7g2Ed6piUqn0tM",
  heroBg:
    "https://lh3.googleusercontent.com/aida/ALJJyrD9M2--RCFRXCWcB4qHaD93smK5owOGp_IsiCkHTWC09Xu6DWN3IpB_Ff215sAFajRlYLX5yfQsGWPeEv7v8-YtfgRpAAr5RnDHdJh-ia0uJ5Yo-6PWm15AUr-DsnNSu_7WTG5b0zqOX_n-xr5wU47jcvJ1wEZsyJ9p8rNgLJMuwCpr-HNA2e57b4Pgq_Ky2LSxi8sigGITHfu6E0lo24yml2gVBQnklrqB331tvELZTYxEaAMQPf2rHPk",
  growthBadge:
    "https://lh3.googleusercontent.com/aida/ALJJyrA5R1a3XjSSmifr32j9-a704-60Cz-8Ak0E70uF9k0RSKCGhzgJOE1VuHhMyVU1V82aamPtB71-9H6zhayUXeLkffdr4O5Kn0ZLGRjp7etofUb9_LNJBT2P1jka6i2vmPJi7659_8BQbBImw_3M8bRgQRboDi7ENilZsDz-nwoJKAXLkLeip4lIn3b4QDgsnrYMk2CEk1lQTEyAwvOtWC-g_g4Dr-MQqIDicM5HG0KvDEybi2IDYYfLsmZn",
  featuredBanner:
    "https://lh3.googleusercontent.com/aida/ALJJyrC3GOYIK-3pUsGzPXXd854Hnv37syYb3YeIO5bsW5yfTCgURdH5QrAcIfRPDruON_AGoAAkqDLcW4hMIL-OYwzJWy-SY4qaV0HGk178ieopmJjaxcsgmmMAJvFZFzguYHEqlBpIF51xm1FyjeC9dBVwpe2K9Gup1esGZmDCT83ipVeNORKy5uVh1aACiQFzwxgfiLNOtCoT7M0FFGHed1FcOgamukgDKU7JPxE14efF3emckeirXLvVAl4",
  advisorPortrait:
    "https://lh3.googleusercontent.com/aida/ALJJyrAnmINnSu4_JhYsW66yzVrfrfaF5_UQn3vJHdTSgBqVBV-t-2UjjY_Ic2y_7IY508UsiIP7sAr93q2xLldfJ2dYQLUWB3VebvIgKDWR8M2CXiYuuzQZr2I779eLNbG76tZuwS2yGGTuyaKLrw0LuSwg9wSqgyepfoQA9rdQN3_07XWFYM4ia40qHidoz76wDY1daRLVvF9jxf0u1poOm8b3i4d4PiIezUGs-u6UQ-okjruSB2zke5xXDuw",
  arunLaptechLogo:
    "https://lh3.googleusercontent.com/aida/ALJJyrDe4AUGSDlFkweVZmlN5G45_5CjgAlFpz2cLXlUBUzBGP76O3oEctUeponYk2KB2im0JXh2Ddm_HcKzelNL1TOdY0hjn_wyldRLYquDZXuNL3-vacuWPyA6awK3sGZ6pR6tvyi4IvEHYKcjVTQn-I7IncAxYT5qgeP5pC042q0rxfz01DZTpDcY0l8UUGE0Og2nLXT9p8SV0EMH8e3Uyag4wzA1ZBeZ0Inv7kFAH-Ce7ICkmaRxmpQXZgu2XphTGr_0wg",
  arunLaptechService:
    "https://lh3.googleusercontent.com/aida/ALJJyrDY8Terap0SlxE2Rpo-CVV0Qn5nVdcEaq6XCJhpxWx3j2YDyyMScf6svK0mfiB8UYA7mPEqoeiWYJjZ4g7yZHQNKOjl-6ZF9QB0ittacZYIXoh0_HPQ_EppWUw9f1CE-OL3aJ_xqlLnwN1TkqpLW-nhIfyEDCjqHYPMJ-BZt2NPBurQQuDTJjr-D9iSueWxRboxPzqkgPioxL_hpkvV24KGz1tX91ro3DWbJ3uvJwvOvzlIBvOil3sTraZznzzYcA",
  serviceAdvisor:
    "https://lh3.googleusercontent.com/aida/ALJJyrANx1S2uonnsvIjmKRR-BNY6pfd5rw2hF9BUDjezruRIjW_UqhtnHc40yeYiUUAOKWSS3hyfjzoJXGTW2MNPBudfWe6mvzlQTQdvIl2fKN87dV2OByjzGUlzHImrm8enGQlI3StbKKJneh6tYBNdiI4k2U9mlOBh-o_mNK32yhtHiTkzDUfq-UHFeZMUxV1qu769haR_wV7bRcffDRV9qmgfWpxhUpGL0-93u0ARXJdu3qy_kl07aW-HEfKcyhDHtvTdnM",
  serviceLifeProtection:
    "https://lh3.googleusercontent.com/aida/ALJJyrCibTN55ovEhSgPv547eHrRYO-zZIYJprPAPjB3HWlbKQEaWMfDR3BJTxWXVH4_9uPhcIga4j22zVYILO_T7krUQll012TXT5t3Ou9TN-NiWS8c3VnkmcjnBnqn0SIcOadzs240YKDoXKrR5SPC-d_llGyxprsAThyBrQqkvFKjR6L_95Flmxhy4QF4stcJLwmSQlAbiQwcJN952IKaHIt7fvAgVUipIL1YhSNr82mzfy5B3MukkMuKxLdDnc_OUBHi5Q",
  starHealthFamily:
    "https://lh3.googleusercontent.com/aida/ALJJyrDVzuYBtIa_aje8JR-qTvO6sQCPB16wEiCQWKxPmWXWjbajNy1_91cUACED32HO7yGGLDedCm6VeNPBR02lMzYfaLasMqNAHXhAz3TwyBS6YI7XJ13EzA0g10kImVn1QU9FfBWOSI9wENDO1y-EeB6jsWTdDPjA5qqdkntd-QtkjOtJgS58SRhbrQ-0Xpocu8w_fXIEYVG6jR-KBORtk2bWC9ie3JdplSGApgn8OBlGnNK2mV3Tj4Ywonzq210",
  award:
    "https://lh3.googleusercontent.com/aida/ALJJyrAkAyJfaWxydycAU2bNgaPgKTRNqOfkmUSNlBBuOFXe2hK8A21DspYNpZWQ9r3mkFAtCR726kbudZ0laEloni8JvV-Me_c-OaaeTJrAr6kptOVKKoh2GzjWr_noIq453Y5QALRx9hpnmuyV9rJRXmWQ0M8Qrys-_lMjsz9cicMhFDWCzckVhSkw_LLYNHa9TMXTEfaYM4F3Avb0QPBCtmxaohpBjI9fqMsvUEOl5vZU333abdlBCPURhJA",
};

export const CONTACT = {
  phoneRaw: "9894461855",
  phoneDisplay: "98944 61855",
  whatsappUrl: "https://wa.me/918883816671",
  whatsappDisplay: "88838 16671",
  emailAbhi: "licchandran2016@gmail.com",
  emailLaptech: "chandranmuthu2010@gmail.com",
};

export const NAV_ITEMS: NavItem[] = [
  { href: "#home-hero", labelTa: "முகப்பு", labelEn: "Home" },
  { href: "#family-welfare-gallery", labelTa: "நிதிப் படங்கள்", labelEn: "Gallery" },
  { href: "#lic-plans", labelTa: "LIC திட்டங்கள்", labelEn: "LIC Plans" },
  { href: "#goal-planner", labelTa: "நிதி திட்டமிடல்", labelEn: "Goal Planner" },
  { href: "#arun-laptech", labelTa: "லேப்டெக்", labelEn: "LapTech" },
  { href: "#support", labelTa: "உதவி மையம்", labelEn: "Support" },
];

export const FEATURED_GALLERY_BANNER = {
  id: "banner-overview",
  src: SITE_IMAGES.featuredBanner,
  alt: "LIC Har Pal Aapke Saath — Term, Endowment, Money Back, ULIP, Pension, Child, Health, and Retirement Plans",
  lightboxCaption: "LIC — Har Pal Aapke Saath: Financial Planning for Your Family Welfare",
};

export const GALLERY_POSTERS: GalleryCard[] = [
  {
    id: "lic-1",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrB_h41YEdOl_o9g9wQw90uXLrZUtRBmFZB5BumVSY4ZDCIs6tNB5ltT-FV3YrIKPDzOAk0zJ8F96aoSDQbEYAHpHLhpN1AAhXoyrakkxwHtUuWFjBKczOF0kFWI4ltUlQ2vMsy17ziM_pr6YsdMkc9ycEUMM6jy__bYbI5pOGMU8fU7TpT2ZS-4bCVBdz5o8rttL9Ndtntq3oAQSh-L7Y-IVNOpCIhOqUm3FT5pRjX_K3uN4spcHyvWmb5H",
    alt: "LIC Jeevan Utsav plan poster",
    lightboxCaption: "Jeevan Utsav — Lifelong Guaranteed Income & Family Cover",
    title: "Lifelong Income Plan with retirement corpus",
    topBorderClass: "border-t-azure",
    iconColorClass: "text-azure",
  },
  {
    id: "lic-2",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrDlwKdEhp8cmVRFe0Ebwt3ZP2yiV6jLL2x3BDdtR0DzaJsGwOYAvnKinstU8u6Stg6hjhtuDvheKVkqQW_8sNR4NignMsTdefvi-0b8QNuDUvwb4toU8Dp_uWOgMCYxxMLLH8gxeojDX87lGsFqZ_MKuU9v9MPWCNzVJ51e07HbhpG0HY-PCK2f4pa1CKHlhuD7qp48jOm7wMOYtAhhfcpwVCf3bn81UYyb6xKVlnwrJnFtIEnk2Php",
    alt: "LIC child education milestone poster",
    lightboxCaption: "Child Education & Future Milestone Plan",
    title: "Deposit plan for pension, Lifetime benefit-Plan1",
    topBorderClass: "border-t-indigo",
    iconColorClass: "text-indigo",
  },
  {
    id: "lic-3",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrA6T4tqBuneES82YDnAo0704KrdY_RgK7TsznlsCEU_qF_fzN92OgWrYnFIT-qiBM1SL0_1RHlUg1nu2m_COo-okPGj420a4DUsOcS4s__EZYSYSFfEbOSlBx-lM4dJzctLNf7KUSkR1WZ27DV269-dLk-5debkQ_pXzy0jtLlGyOyJN9Awn1IhfhnxXrdlUi5rOIZl1NgUa-zGFliZc0ESSBFu-AlsvNV0l6lYe7AvfXEtLRjESKI7",
    alt: "LIC savings and bonus plan poster",
    lightboxCaption: "Smart Savings & Guaranteed Bonus Growth",
    title: "Deposit plan for pension, Lifetime benefit-Plan2",
    topBorderClass: "border-t-emerald",
    iconColorClass: "text-emerald",
  },
  {
    id: "lic-4",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrDsVq9s7fiOBxmd3OZFGEjsrLe9MT0xkFgHFW8fmbBeImMx7v5XKLDg5COjr2XuQQ9AXvFk12nv5fW4hQjoNDnfB6ltWrwG8KA7xy_cH5JICryWMGTocvx8e6vBu1vjn4EBMuD3VQMRfhBQjK5-OadaL7VGcylL5vc6gr_cclXSYWPcSMfN-YkHnduAdqgwb_SfxELYkOx2qnAFl6hKimihIXCK2MUIJsRztTxepFwrQtYoffY86YsgZEbI",
    alt: "LIC family protection plan poster",
    lightboxCaption: "Family Protection & Risk Cover",
    title: "Term plan as Family Risk Cover and Protection",
    topBorderClass: "border-t-coral",
    iconColorClass: "text-coral",
  },
  {
    id: "lic-5",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrDDB7C7tcm_Zn3ArMeNAU8e1i-cuaokKcAyE0zetuZDZx3nlSop4qvHPBR2dR-NQj4E8PXZbefD_Iwo_bZY_ZoWWG4EMQqHVACcPjyCReIZ-RwRFxupKe0bNIfa3kpmbWbeX22NWO76LlqGUeB2ZTkxo5uy3uA_Klj_Fr31TaDB1XRLaDUGKzITJIUkqCLwQp-_DrTNdUwybj15taQJf8E-KJmW4t7U8k_2SKA01RoTplFn94UcOhgmSW2a",
    alt: "LIC Jeevan Labh poster",
    lightboxCaption: "Jeevan Labh — Limited Premium, High Return",
    title: "Limited Pay Savings, Create retire corpus",
    topBorderClass: "border-t-secondary",
    iconColorClass: "text-on-gold-tint",
  },
  {
    id: "lic-6",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrAk-I0KtKM_KOiZreSyseefBR1VD-J618yUaFokW3EeVFmosCSDVocsqTVBI-t-DuQBUcO5EzVhWVfFuX26GYy1gxVEV_HpXEPFqRX-su3-VzVS73VWGVJfoq206Nd6pkDoNV44E7q0fqiwQPpT3R3-wGrK4LIwzjuRzgaMDhKDf-Fm93wafuK4aUjYZc47YJF8c7nJkkRQncTc0QC4fohjXi1K1HpWQJa38DEDf_EikJ6rgSu0Gmuw",
    alt: "LIC retirement pension poster",
    lightboxCaption: "Retirement & Regular Pension Income",
    title: "LIC Sovereign Guarantee by Central Government",
    topBorderClass: "border-t-azure",
    iconColorClass: "text-azure",
  },
  {
    id: "lic-7",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrDsQd4FbRuyI8iewaw5tz7nKrkv7FuDSmvqUAlboDaXmIjfo3_29PXHhOTTns-PXVxRtl5RCYfkxLZ7CAMly4o7oPvkZrYkdKsv_PcEmt04UPL6riEjYrgbt7l1iWZ2acomWpcWUAlHMkGVNPnZUCqONVwDCEJZ3IDj3gUE2pCAElwNlQ32O7z_9kxr-81hnHCmo0TcWJy-pDG-yfe1MkUGuw0CCpYadWO8QybqPzn9SkI9efojfx76y1g",
    alt: "LIC term protection poster",
    lightboxCaption: "Family Financial Security & Term Cover",
    title: "Life time pension with family protection",
    topBorderClass: "border-t-indigo",
    iconColorClass: "text-indigo",
  },
  {
    id: "lic-8",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrAKCMSAa8l5VJDq6VxiRBZH1XMwEspxWB5tHdrRQKak9d6Gly41vxVRMEqHkHK0aI1lopn5clLpEsdiDKb5X5YjUZXaNy3G_7FNh6CNoocrB9yn-B81sblFfUwhvC6RWB2rFZA3dk0Othq5PTs-fgGsuNAq9VCcpaxM7_23RGFGDn2i5qi137cNNVOrKoYePltOjGftLQhxSCZmvpUS5PcWbQ0Io5exQrbNdt1IbXMluztXMb93IM6tKOud",
    alt: "Wealth creation visual guide",
    lightboxCaption: "Goal-Based Wealth Creation Plan",
    title: "Wealth Creation with Life long pension",
    topBorderClass: "border-t-emerald",
    iconColorClass: "text-emerald",
  },
  {
    id: "lic-9",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrCuSb2V36EEXfWrMtuXOxg2aryhJqvUhRamLMCfZss0snebUVtmAFMTr6yc2Dm4l0v-HXAW7Ng1LuP4gliDLN3vM3rybT0E4TI3y-buLPtxI6oWZE4FcZGf-I-nPC5hQfhAky8MZ_OpT9sa1E_Y7q4qaOEGSZpDMhigGPTvvd1CrxfYEb98PTvATwYzIT3oWw1XEcwqIeiwxKcaiNF_mJn5BlrIByH-uaANR6f78wkyND6TEAcEMkYeXW20",
    alt: "Child future visual guide",
    lightboxCaption: "Child Future & Higher Education",
    title: "Child Higher education and bright Future",
    topBorderClass: "border-t-coral",
    iconColorClass: "text-coral",
  },
  {
    id: "lic-10",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrDCfP5aADg3ylcJ7pCD1_P4eUZr0R-SRspkZpXdB1acG0lOzMvXRabrQQLwk9rTsTTyVftKh5QbsphUMKH2Dvh6HhmyJ6pTb7foVEx-wlwFEWc22hjx_48iMq3JENqdiPR1eULdn58o1LoCl6tYk9tkWuAlNDpuAFflztPROjT9p-G8-fCha_A4QRN8WkDX9NBUln2st9x3vhzvOQuMolHYYNphGBojKsS3vFfW583soM5v0gu4kY5uXBY",
    alt: "Family welfare visual guide",
    lightboxCaption: "Long-Term Family Welfare Cover",
    title: "Pension plan and E-property for Family Welfare",
    topBorderClass: "border-t-secondary",
    iconColorClass: "text-on-gold-tint",
  },
  {
    id: "lic-11",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrCbigwtYEpo32I7v1P8oFNBPnrEp8W7A2AdsjQfdUasXEEzN2CoS7TFbFoyoZOsucuBHlYysj6Ydf8Twe4KWIY4HaGfSVQp_oUFtfjwC986ho6cPjjDJD6ci9QUu9lRB3aFw8tTqOaHkjRVYr5bGc6v9hM2KL_46lV1dOHfL0CXGD3hiBEH9rsP_BTK8v0gnTSkGpCCt-_VYbDSnYl6CF8qXPG62Gpu_P11nCcSWRE3nqFmw3PabCyPVw8_",
    alt: "Guaranteed returns visual guide",
    lightboxCaption: "Guaranteed Returns & Protection",
    title: "Child Higher education to ensure the AIM",
    topBorderClass: "border-t-azure",
    iconColorClass: "text-azure",
  },
  {
    id: "lic-12",
    src: "https://lh3.googleusercontent.com/aida/ALJJyrBokNgZH8lI0k7emXAHy6ywyQ--2CghNVYGKqWZzI5InBlIEkn6B-3Flk-vqQ_oHrG7HIWy6ZuilPAaeBlmJIAvS4xjgFst0MjKr3yzSPyIPone_OYnWW9z0eJ5KWCcTHZBnxq4qH76aasgYkyr9jo9v6IEuH5FnlV2KtjbU0k2Bd-soBwzFht1tGn-tH_X8V4oBeQRRAL50gQph72vNNMyB9Ux1NMRZglwTF_HQJjEWDi6kf1dcOs_A6Gr",
    alt: "Family protection roadmap visual guide",
    lightboxCaption: "Complete Family Protection Roadmap",
    title: "Different savings to different benefits",
    topBorderClass: "border-t-emerald",
    iconColorClass: "text-emerald",
  },
];

export const ALL_LIGHTBOX_ITEMS: LightboxItem[] = [
  {
    id: FEATURED_GALLERY_BANNER.id,
    src: FEATURED_GALLERY_BANNER.src,
    caption: FEATURED_GALLERY_BANNER.lightboxCaption,
  },
  ...GALLERY_POSTERS.map((p) => ({
    id: p.id,
    src: p.src,
    caption: p.lightboxCaption,
  })),
  {
    id: "growth-badge",
    src: SITE_IMAGES.growthBadge,
    caption: "ABHI FINTECH SOLUTIONS — M. Chandran Financial Planner LIC & Star Health Growth Badge",
  },
  {
    id: "laptech-service",
    src: SITE_IMAGES.arunLaptechService,
    caption: "ARUN LAPTECH SOLUTIONS — Computer, Laptop Repair & Networking Service",
  },
  {
    id: "advisor-portrait",
    src: SITE_IMAGES.advisorPortrait,
    caption: "M. Chandran — LIC Insurance Agent & Star Health Advisor",
  },
  {
    id: "service-advisor",
    src: SITE_IMAGES.serviceAdvisor,
    caption: "Family Advisory — Personal Financial Guidance",
  },
  {
    id: "service-life",
    src: SITE_IMAGES.serviceLifeProtection,
    caption: "Life Protection — Lifelong Family Security",
  },
  {
    id: "star-health",
    src: SITE_IMAGES.starHealthFamily,
    caption: "Star Health Cover — Cashless Family Medical Protection",
  },
  {
    id: "award",
    src: SITE_IMAGES.award,
    caption: "Achievement — Mr. M. Chandran One Day Premium Millionaire LIC Recognition Award",
  },
];

export const GOAL_OPTIONS: GoalOption[] = [
  {
    id: "Child Higher Education",
    labelTa: "குழந்தைகளின் உயர்கல்வி சேமிப்பு",
    labelEn: "Child Higher Education",
    summaryTa: "குழந்தைகள் உயர்கல்வி",
    summaryEn: "Child Higher Education",
  },
  {
    id: "Family Life Protection",
    labelTa: "குடும்ப ஆயுள் காப்பீடு & பாதுகாப்பு",
    labelEn: "Family Life Protection",
    summaryTa: "குடும்ப ஆயுள் பாதுகாப்பு",
    summaryEn: "Family Life Protection",
  },
  {
    id: "Child Marriage Milestone",
    labelTa: "குழந்தைகள் திருமண நிதித் திட்டம்",
    labelEn: "Child Marriage Milestone",
    summaryTa: "குழந்தைகள் திருமண நிதி",
    summaryEn: "Child Marriage Milestone",
  },
  {
    id: "Retirement Income Corpus",
    labelTa: "ஓய்வூதியம் & மாதாந்திர வருமானம்",
    labelEn: "Retirement Income Corpus",
    summaryTa: "ஓய்வூதியம் & வருமானம்",
    summaryEn: "Retirement Income Corpus",
  },
  {
    id: "Existing Policy Review",
    labelTa: "தற்போதைய பாலிசி ஆய்வு & சேவை",
    labelEn: "Existing Policy Review",
    summaryTa: "பாலிசி ஆய்வு & சேவை",
    summaryEn: "Existing Policy Review",
  },
  {
    id: "Star Health Family Floater",
    labelTa: "ஸ்டார் ஹெல்த் குடும்ப மருத்துவக் காப்பீடு",
    labelEn: "Star Health Family Floater",
    summaryTa: "ஸ்டார் ஹெல்த் குடும்ப காப்பீடு",
    summaryEn: "Star Health Family Floater",
  },
];

export const HORIZON_OPTIONS: ChoiceOption[] = [
  {
    id: "15 – 20+ Years",
    labelTa: "15 – 20+ ஆண்டுகள்",
    labelEn: "15 – 20+ Years",
    summaryTa: "15 – 20+ ஆண்டுகள்",
    summaryEn: "15 – 20+ Years",
  },
  {
    id: "10 – 15 Years",
    labelTa: "10 – 15 ஆண்டுகள்",
    labelEn: "10 – 15 Years",
    summaryTa: "10 – 15 ஆண்டுகள்",
    summaryEn: "10 – 15 Years",
  },
  {
    id: "5 – 10 Years",
    labelTa: "5 – 10 ஆண்டுகள்",
    labelEn: "5 – 10 Years",
    summaryTa: "5 – 10 ஆண்டுகள்",
    summaryEn: "5 – 10 Years",
  },
];

export const BUDGET_OPTIONS: ChoiceOption[] = [
  {
    id: "₹25,000+ / mo",
    labelTa: "₹25,000+ / மாதம்",
    labelEn: "₹25,000+ / mo",
    summaryTa: "₹25,000+ / மாதம்",
    summaryEn: "₹25,000+ / mo",
  },
  {
    id: "₹10,000 – ₹25,000 / mo",
    labelTa: "₹10,000 – ₹25,000 / மாதம்",
    labelEn: "₹10,000 – ₹25,000 / mo",
    summaryTa: "₹10,000 – ₹25,000 / மாதம்",
    summaryEn: "₹10,000 – ₹25,000 / mo",
  },
  {
    id: "₹5,000 – ₹10,000 / mo",
    labelTa: "₹5,000 – ₹10,000 / மாதம்",
    labelEn: "₹5,000 – ₹10,000 / mo",
    summaryTa: "₹5,000 – ₹10,000 / மாதம்",
    summaryEn: "₹5,000 – ₹10,000 / mo",
  },
  {
    id: "₹3,000 – ₹5,000 / mo",
    labelTa: "₹3,000 – ₹5,000 / மாதம்",
    labelEn: "₹3,000 – ₹5,000 / mo",
    summaryTa: "₹3,000 – ₹5,000 / மாதம்",
    summaryEn: "₹3,000 – ₹5,000 / mo",
  },
];

export const MODE_OPTIONS: ChoiceOption[] = [
  {
    id: "Direct Visit (Madurai)",
    labelTa: "நேரடி சந்திப்பு",
    labelEn: "In-Person Visit",
    summaryTa: "நேரடி சந்திப்பு (மதுரை)",
    summaryEn: "Direct Visit (Madurai)",
    icon: "location_on",
  },
  {
    id: "WhatsApp Consultation",
    labelTa: "வாட்ஸ்அப்",
    labelEn: "WhatsApp",
    summaryTa: "வாட்ஸ்அப் ஆலோசனை",
    summaryEn: "WhatsApp Consultation",
    icon: "chat",
  },
  {
    id: "Phone Call",
    labelTa: "தொலைபேசி",
    labelEn: "Phone Call",
    summaryTa: "தொலைபேசி ஆலோசனை",
    summaryEn: "Phone Call",
    icon: "call",
  },
  {
    id: "Video Call",
    labelTa: "வீடியோ அழைப்பு",
    labelEn: "Video Call",
    summaryTa: "வீடியோ அழைப்பு",
    summaryEn: "Video Call",
    icon: "videocam",
  },
];

export const TIME_SLOT_OPTIONS = [
  {
    value: "Morning (10:00 AM – 1:00 PM)",
    labelTa: "காலை (10:00 AM – 1:00 PM)",
    labelEn: "Morning (10:00 AM – 1:00 PM)",
  },
  {
    value: "Afternoon (2:00 PM – 5:00 PM)",
    labelTa: "மதியம் (2:00 PM – 5:00 PM)",
    labelEn: "Afternoon (2:00 PM – 5:00 PM)",
  },
  {
    value: "Evening (5:30 PM – 8:00 PM)",
    labelTa: "மாலை (5:30 PM – 8:00 PM)",
    labelEn: "Evening (5:30 PM – 8:00 PM)",
  },
];
