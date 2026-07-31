import { SectionShell } from "./SectionShell";

const EXPERIENCES = [
  {
    date: "Feb 2024 – Present",
    title: "Android Developer",
    company: "Milespeak Technologies Pvt. Ltd.",
    isLatest: true,
    colorTheme: {
      bg: "bg-violet-100 dark:bg-violet-900",
      text: "text-violet-600 dark:text-violet-300"
    },
    tech: ["Kotlin", "XML", "Jetpack Compose", "MVVM", "Retrofit", "Room DB", "Firebase", "JUnit", "Espresso"],
    descriptions: [
      "Developed and managed Android apps using Kotlin and Java.",
      "Designed modern UIs with XML, Jetpack Compose, and Material 3 Design principles.",
      "Built scalable MVVM architectures with Room Database for offline data caching and performance.",
      "Integrated RESTful APIs using Retrofit for secure and seamless backend communication.",
      "Added Firebase features: authentication, analytics, crashlytics, push notifications, and social logins.",
      "Implemented location features with Ola Maps SDK, PayU for payments, and OCR for document scanning.",
      "Improved app performance, memory efficiency, and compatibility across Android versions.",
      "Successfully launched and maintained production apps on Google Play Store.",
    ],
  },
];

const BriefcaseIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const ExperienceEntry = ({ item }) => {
  return (
    <div className="relative mb-10 last:mb-0">
      <div className={`absolute left-4 -translate-x-1/2 w-9 h-9 rounded-full
        flex items-center justify-center z-10 ring-[6px] ring-bg dark:ring-dark-bg ${item.colorTheme.bg} ${item.colorTheme.text}`}>
        <BriefcaseIcon />
      </div>

      <div className="ml-12">
        <div className="flex items-center flex-wrap gap-2 mb-1">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {item.title} · {item.company}
          </h3>
          {/* {item.isLatest && (
            <span className="text-xs font-medium px-2 py-0.5 rounded-lg
              bg-accent-muted dark:bg-violet-900/40 text-accent dark:text-violet-300 border border-accent/20 dark:border-violet-700/50">
              Latest
            </span>
          )} */}
        </div>
        <time className="text-sm text-slate-500 dark:text-dark-text-muted block mb-3">{item.date}</time>

        {item.tech && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {item.tech.map((t) => (
              <span key={t} className="text-xs px-2 py-0.5 rounded bg-border dark:bg-dark-border text-slate-700 dark:text-dark-text-secondary font-medium">
                {t}
              </span>
            ))}
          </div>
        )}

        <ul className="space-y-1.5 text-sm text-slate-700 dark:text-dark-text-secondary leading-relaxed">
          {item.descriptions.map((desc, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 flex-shrink-0" />
              {desc}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export const Experience = ({ sections, onNavClick }) => {
  return (
    <SectionShell
      id="experience"
      title="Experience"
      subtitle="Where theory meets production and ideas turn into code!"
      sections={sections}
      onNavClick={onNavClick}
    >
      <div className="relative w-full pt-1">
        <div className="absolute left-4 top-2 bottom-2 w-px tl-line z-0" aria-hidden="true" />
        {EXPERIENCES.map((item, i) => (
          <ExperienceEntry key={i} item={item} />
        ))}
      </div>
    </SectionShell>
  );
};

