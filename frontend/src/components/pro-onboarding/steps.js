// خطوات المعالج — key لأول ثلاث خطوات = أسماء sections من GET /api/pro/onboarding
export const STEPS = [
  { n: 1, key: "specialty", title: "التخصص والمهنة" },
  { n: 2, key: "experience", title: "الخبرة والمناطق" },
  { n: 3, key: "documents", title: "الوثائق والهوية" },
  { n: 4, key: "submit", title: "المراجعة والإرسال" },
];

export const fieldClass =
  "w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-[#006591]/40 dark:focus:border-sky-500/40 focus:bg-white dark:focus:bg-slate-800 px-3.5 py-2.5 text-sm outline-none transition";
