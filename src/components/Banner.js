import { SectionShell } from "./SectionShell";
import { useEffect, useRef } from "react";

/**
 * Banner Component
 * 
 * Represents the hero/introduction section of the portfolio.
 * Displays the main greeting, a short bio with subtle tech humor, and quick action buttons.
 */
export const Banner = ({ sections, onNavClick }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timer = setTimeout(() => el.classList.add("in"), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SectionShell
      id="home"
      title="Yousuf Buhari K M"
      subtitle="Android Developer • Traded gears for Git!"
      sections={sections}
      onNavClick={onNavClick}
    >
      <div ref={ref} className="hero-fade w-full space-y-6">
        <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
          Hey! I'm an Android developer from a mechanical engineering background who swapped torque, gears, and thermal dynamics for{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-100">Kotlin</span> and{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-100">Jetpack Compose</span> — alongside{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-100">React</span> and{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-100">Shopify (Liquid)</span>. 
          With nearly 3 years of battle-tested experience shipping production Android apps, responsive web interfaces, and custom e-commerce storefronts,
          I specialize in turning <strong className="text-slate-900 dark:text-slate-100 font-semibold">"it works on my machine"</strong> into{" "}
          <strong className="text-slate-900 dark:text-slate-100 font-semibold">"it works flawlessly for thousands of users."</strong>
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 pb-1">
          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-zinc-800/60 border border-slate-200 dark:border-zinc-700/60 flex flex-col items-start hover:border-accent/50 transition-colors">
            <span className="text-xl mb-1">🚀</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Experience</span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">3 Years</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-zinc-800/60 border border-slate-200 dark:border-zinc-700/60 flex flex-col items-start hover:border-accent/50 transition-colors">
            <span className="text-xl mb-1">🛠️</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Projects Built</span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">5+ Projects</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-zinc-800/60 border border-slate-200 dark:border-zinc-700/60 flex flex-col items-start hover:border-accent/50 transition-colors">
            <span className="text-xl mb-1">☕</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Main Engine</span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Coffee & Kotlin</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-zinc-800/60 border border-slate-200 dark:border-zinc-700/60 flex flex-col items-start hover:border-accent/50 transition-colors">
            <span className="text-xl mb-1">🐛</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Bugs Exterminated</span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Countless</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://drive.google.com/file/d/1IVqPzTmsnx4_gAb1_lXOv-8jgcsc-ejq/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            id="hero-resume-btn"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg
              bg-accent hover:bg-accent-hover text-white text-sm font-semibold
              shadow-sm hover:shadow transition-all duration-150"
          >
            Get Resume
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>

          <button
            onClick={() => onNavClick("connect")}
            id="hero-contact-btn"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg
              border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-800
              text-slate-800 dark:text-slate-200 text-sm font-medium
              hover:bg-slate-100 dark:hover:bg-zinc-700 transition-colors duration-150"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send Mail
          </button>
        </div>
      </div>
    </SectionShell>
  );
};
