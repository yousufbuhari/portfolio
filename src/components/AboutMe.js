import { SectionShell } from "./SectionShell";
import { useInView } from "../hooks/useInView";

/**
 * AboutMe Component
 * 
 * Renders a clean, professional "About Me" section with subtle punchlines
 * and a stylish quote callout box.
 */
export const AboutMe = ({ sections, onNavClick }) => {
  const { ref, isVisible } = useInView();

  return (
    <SectionShell
      id="aboutme"
      title="About Me"
      subtitle="More than just a title — let’s dive deeper!"
      sections={sections}
      onNavClick={onNavClick}
    >
      <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} space-y-6 w-full max-w-4xl`}>
        <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
          Hey there! I'm <strong className="text-slate-900 dark:text-slate-100 font-semibold">Yousuf Buhari K M</strong> — an Android Developer who builds high-performance mobile applications, responsive web experiences, and custom Shopify storefronts that don't make users want to throw their devices across the room.
        </p>

        <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
          My journey actually started with a <strong className="text-slate-900 dark:text-slate-100 font-semibold">B.E. in Mechanical Engineering</strong>. But after realizing that physical machines don't come with an <code className="text-xs sm:text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-accent dark:text-accent-muted font-mono">Undo</code> button or dark mode, I pivoted into software. I completed an intensive Java Full Stack program at <strong className="text-slate-900 dark:text-slate-100 font-semibold">Jspiders</strong>, trading blueprints for code repositories — and I haven't looked back since.
        </p>

        <div className="my-6 p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-zinc-800/60 border border-slate-200 dark:border-zinc-700/80 shadow-sm relative overflow-hidden">
          <p className="text-sm sm:text-base italic text-slate-700 dark:text-slate-200 leading-relaxed relative z-10">
            <span className="font-semibold text-accent dark:text-accent-muted not-italic mr-1.5">Developer Motto:</span>
            "If a feature takes 5 minutes to explain, it shouldn't take 5 seconds to load. And if it breaks at 2 AM, it was definitely a temporary solar flare."
          </p>
        </div>

        <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
          For nearly three years, I've been crafting production-grade Android apps using <span className="font-semibold text-slate-900 dark:text-slate-100">Kotlin</span>, <span className="font-semibold text-slate-900 dark:text-slate-100">Jetpack Compose</span>, and <span className="font-semibold text-slate-900 dark:text-slate-100">MVVM architecture</span>. From optimizing real-time location services to building rock-solid backend integrations, I focus on clean code and smooth UI performance.
        </p>

        <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
          Alongside mobile development, I build responsive web applications with <span className="font-semibold text-slate-900 dark:text-slate-100">React 19</span>, <span className="font-semibold text-slate-900 dark:text-slate-100">Vite</span>, and <span className="font-semibold text-slate-900 dark:text-slate-100">Tailwind CSS</span>, as well as custom <span className="font-semibold text-slate-900 dark:text-slate-100">Shopify Online Store 2.0</span> storefronts powered by <span className="font-semibold text-slate-900 dark:text-slate-100">Liquid</span>, metafields, and automated theme deployments. Whether targeting Android, the browser, or an online storefront, my goal remains the same: build fast, intuitive, and reliable software that solves real problems.
        </p>
      </div>
    </SectionShell>
  );
};

