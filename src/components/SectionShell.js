/**
 * SectionShell Component
 * 
 * A reusable wrapper component that provides consistent padding, title/subtitle formatting,
 * and bottom navigation buttons (Previous/Next) across all main sections.
 * 
 * @param {string} id - The unique identifier for the section
 * @param {string} title - The main heading text
 * @param {string} subtitle - The secondary heading text
 * @param {ReactNode} children - The actual content of the section
 * @param {Array} sections - The list of all sections (used for Previous/Next navigation)
 * @param {Function} onNavClick - Callback for navigation button clicks
 */
export const SectionShell = ({
  id,
  title,
  subtitle,
  children,
  sections = [],
  onNavClick,
}) => {
  const idx  = sections.findIndex((s) => s.id === id);
  const prev = idx > 0 ? sections[idx - 1] : null;
  const next = idx >= 0 && idx < sections.length - 1 ? sections[idx + 1] : null;

  return (
    <section
      id={id}
      className="min-h-[calc(100vh-var(--topbar-height))] flex flex-col justify-between"
      aria-label={title}
    >
      {/* Content area */}
      <div className="flex-1 px-6 sm:px-10 md:px-12 py-8 sm:py-12 w-full">
        <div className="section-content">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl sm:text-2xl font-bold text-slate-600 dark:text-slate-400 mb-8 leading-snug">
              {subtitle}
            </p>
          )}
          {children}
        </div>
      </div>

      <div className="flex items-center justify-between px-6 sm:px-10 md:px-12 py-5 border-t border-border dark:border-dark-border w-full">
        {prev ? (
          <button
            onClick={() => onNavClick?.(prev.id)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg
              text-sm font-medium text-slate-800 dark:text-slate-200
              hover:bg-border dark:hover:bg-dark-border transition-colors duration-150"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            {prev.label}
          </button>
        ) : (
          <span />
        )}

        {next ? (
          <button
            onClick={() => onNavClick?.(next.id)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg
              text-sm font-medium text-slate-800 dark:text-slate-200
              hover:bg-border dark:hover:bg-dark-border transition-colors duration-150 ml-auto"
          >
            {next.label}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ) : (
          <span />
        )}
      </div>
    </section>
  );
};
