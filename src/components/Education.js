import { SectionShell } from "./SectionShell";

const BookIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const CodeIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

const CapIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
  </svg>
);

const EDUCATION = [
  {
    date: "Feb 2024 – May 2024",
    title: "Android Development",
    institution: "Udemy Course",
    IconComponent: BookIcon,
    colorTheme: {
      bg: "bg-violet-100 dark:bg-violet-900",
      text: "text-violet-600 dark:text-violet-300"
    },
    tech: ["Kotlin", "XML", "Jetpack Compose", "Android SDK", "MVVM", "Room DB", "Firebase", "REST APIs", "Retrofit"],
    descriptions: [
      "Learned Android app development using Kotlin and core Android fundamentals.",
      "Designed modern and responsive UIs using XML and Jetpack Compose.",
      "Implemented MVVM architecture for clean and maintainable code structure.",
      "Integrated REST APIs using Retrofit for real-time data handling.",
      "Worked with Room Database for local data persistence.",
      "Implemented Firebase Authentication and push notifications.",
    ],
  },
  {
    date: "July 2023 – Feb 2024",
    title: "Java Full Stack Web Development",
    institution: "Jspiders",
    IconComponent: CodeIcon,
    colorTheme: {
      bg: "bg-violet-100 dark:bg-violet-900",
      text: "text-violet-600 dark:text-violet-300"
    },
    tech: ["Java", "HTML", "CSS", "JavaScript", "SQL", "JSP", "Servlets", "Apache Tomcat", "Maven"],
    descriptions: [
      "Learned full-stack web development using Java.",
      "Created responsive web pages with HTML, CSS, and JavaScript.",
      "Designed and managed SQL databases for better data handling.",
      "Worked on projects using CRUD operations and the MVC pattern.",
    ],
  },
  {
    date: "Aug 2019 – May 2023",
    title: "B.E Mechanical Engineering",
    institution: "PSNACET, Dindigul",
    IconComponent: CapIcon,
    colorTheme: {
      bg: "bg-violet-100 dark:bg-violet-900",
      text: "text-violet-600 dark:text-violet-300"
    },
    descriptions: [
      "Completed Bachelor's in Mechanical Engineering, building analytical and problem-solving skills.",
      "Worked on academic projects and assignments applying engineering concepts.",
      "Attended workshops and technical sessions to broaden technical knowledge.",
      "Completed mini and main projects with hands-on experience in design and analysis.",
    ],
  },
];

const EducationEntry = ({ item }) => {
  const Icon = item.IconComponent;

  return (
    <div className="relative mb-10 last:mb-0">
      <div className={`absolute left-4 -translate-x-1/2 w-9 h-9 rounded-full
        flex items-center justify-center z-10 ring-[6px] ring-bg dark:ring-dark-bg ${item.colorTheme.bg} ${item.colorTheme.text}`}>
        <Icon />
      </div>

      <div className="ml-12">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-0.5">
          {item.title} · {item.institution}
        </h3>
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

export const Education = ({ sections, onNavClick }) => {
  return (
    <SectionShell
      id="education"
      title="Education"
      subtitle="The foundation of my engineering journey and learning!"
      sections={sections}
      onNavClick={onNavClick}
    >
      <div className="relative w-full pt-1">
        <div className="absolute left-4 top-2 bottom-2 w-px tl-line z-0" aria-hidden="true" />
        {EDUCATION.map((item, i) => (
          <EducationEntry key={i} item={item} />
        ))}
      </div>
    </SectionShell>
  );
};
