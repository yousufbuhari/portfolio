import "./App.css";
import { useEffect, useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { Banner } from "./components/Banner";
import { AboutMe } from "./components/AboutMe";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Loader } from "./components/Loader";
import { Footer } from "./components/Footer";

/**
 * Main navigation sections of the portfolio.
 * Used for sidebar and bottom navigation routing.
 */
const SECTIONS = [
  { id: "home", label: "Introduction" },
  { id: "aboutme", label: "About Me" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills & Tools" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "connect", label: "Contact" },
];

/**
 * App Component
 * 
 * The root component of the portfolio application.
 * Manages global state including:
 * - Theme (Light/Dark mode)
 * - Active Section (Routing based on hash)
 * - Mobile Menu state
 * 
 * Also handles the layout structure (TopBar, Sidebar, Main Content).
 */
function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });
  const [activeSection, setActive]  = useState(() => {
    const hash = window.location.hash.replace("#", "");
    return SECTIONS.some((s) => s.id === hash) ? hash : "home";
  });
  const [mobileMenuOpen, setMobile] = useState(false);


  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);


    return () => {
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Apply dark mode class to root */
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const switchSection = useCallback((id) => {
    setMobile(false);
    setActive(id);
    window.location.hash = id;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  /* Listen for back/forward navigation */
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      const nextSection = SECTIONS.some((s) => s.id === hash) ? hash : "home";
      setActive(nextSection);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  /* Lock scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  /* Swipe gesture for mobile menu */
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    // Ignore swipes that start near the left edge (system back navigation)
    if (touchStart < 50) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isRightSwipe && !mobileMenuOpen) {
      // Open if on mobile screen
      if (window.innerWidth < 768) {
        setMobile(true);
      }
    }
    if (isLeftSwipe && mobileMenuOpen) {
      setMobile(false);
    }
  };

  if (loading) {
    return (
      <>
        <Helmet>
          <title>Yousuf Buhari K M | Portfolio</title>
        </Helmet>
        <Loader />
      </>
    );
  }

  const currentSection = SECTIONS.find((s) => s.id === activeSection);
  const pageTitle = currentSection
    ? `${currentSection.label} | Yousuf Buhari K M` : ""; 

  return (
    <div 
      className="min-h-screen bg-bg dark:bg-dark-bg text-text-primary dark:text-dark-text-primary flex flex-col justify-between transition-colors duration-200"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <Helmet>
        <title>{pageTitle}</title>
      </Helmet>
      {/* ── Top bar with theme toggle */}
      <TopBar
        onMenuToggle={() => setMobile(!mobileMenuOpen)}
        onNavClick={switchSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="flex flex-1" style={{ paddingTop: "var(--topbar-height)" }}>
        {/* ── Left sidebar (desktop) */}
        <Sidebar
          sections={SECTIONS}
          activeSection={activeSection}
          onNavClick={switchSection}
          mobileOpen={mobileMenuOpen}
          onMobileClose={() => setMobile(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* ── Main content panel */}
        <main className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="flex-1 animate-subtle-fade origin-top" key={activeSection}>
            {activeSection === "home" && <Banner sections={SECTIONS} onNavClick={switchSection} />}
            {activeSection === "aboutme" && <AboutMe sections={SECTIONS} onNavClick={switchSection} />}
            {activeSection === "projects" && <Projects sections={SECTIONS} onNavClick={switchSection} />}
            {activeSection === "skills" && <Skills sections={SECTIONS} onNavClick={switchSection} />}
            {activeSection === "experience" && <Experience sections={SECTIONS} onNavClick={switchSection} />}
            {activeSection === "education" && <Education sections={SECTIONS} onNavClick={switchSection} />}
            {activeSection === "connect" && <Contact sections={SECTIONS} onNavClick={switchSection} />}
          </div>
          <Footer />
        </main>
      </div>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[10000] bg-black/40 md:hidden"
          onClick={() => setMobile(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

export default App;
