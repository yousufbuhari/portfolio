import { useEffect, useState } from "react";

export const Sidebar = ({ sections, activeSection, onNavClick, mobileOpen, onMobileClose, theme, onToggleTheme }) => {
  // eslint-disable-next-line no-unused-vars
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <aside
        className="hidden md:flex flex-col sticky top-0 flex-shrink-0 border-r border-border dark:border-dark-border bg-bg dark:bg-dark-bg transition-colors duration-200 rounded-r-2xl"
        style={{
          width: "var(--sidebar-width)",
          height: "calc(100vh - var(--topbar-height))",
          top: "var(--topbar-height)",
        }}
        aria-label="Section navigation"
      >
        <SidebarContent sections={sections} activeSection={activeSection} onNavClick={onNavClick} />
      </aside>

      <div 
        className={`fixed inset-0 z-[10001] flex justify-start md:hidden pointer-events-none transition-all duration-500 ${mobileOpen ? "visible" : "invisible"}`}
        aria-hidden={!mobileOpen}
      >
        <div 
          className={`absolute inset-0 backdrop-blur-sm bg-slate-900/20 dark:bg-black/40 pointer-events-auto ${mobileOpen ? "block" : "hidden"}`}
          onClick={onMobileClose}
        />

        <div 
          className={`relative w-[240px] max-w-[70vw] h-full flex flex-col bg-bg-card dark:bg-dark-card shadow-[8px_0_30px_rgba(0,0,0,0.12)] pointer-events-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-r-2xl ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-5 border-b border-border dark:border-dark-border h-[var(--topbar-height)]">
            <div className="flex items-center gap-1.5">
              <div className="flex items-center text-accent">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m18 16 4-4-4-4" />
                  <path d="m6 8-4 4 4 4" />
                  <path d="m14.5 4-5 16" />
                </svg>
              </div>
              <span className="font-bold text-[20px] tracking-wide text-text-primary dark:text-dark-text-primary">
                YB<span className="text-accent">.</span>
              </span>
            </div>
            
            <div className="flex items-center gap-2.5">
              <button onClick={onMobileClose} className="w-6 h-6 flex items-center justify-center text-text-secondary dark:text-dark-text-secondary hover:text-text-primary dark:hover:text-dark-text-primary transition-colors">
                <svg className="w-[1.15rem] h-[1.15rem]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className="px-5 py-6 flex-1 overflow-y-auto no-scrollbar">            
            <div className="flex flex-col gap-2">
              {sections.map(({ id, label }) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(e) => { e.preventDefault(); onNavClick(id); onMobileClose(); }}
                    className={`group flex items-center justify-between py-2 text-sm transition-all duration-300 ${
                      isActive 
                        ? "text-text-primary dark:text-dark-text-primary font-medium" 
                        : "text-text-secondary dark:text-dark-text-secondary hover:text-text-primary dark:hover:text-dark-text-primary"
                    }`}
                  >
                    <div className="flex items-center">
                      <span className={`h-px transition-all duration-300 mr-3 ${
                        isActive 
                          ? 'w-6 bg-text-primary dark:bg-dark-text-primary' 
                          : 'w-0 bg-transparent group-hover:w-3 group-hover:bg-text-secondary dark:group-hover:bg-dark-text-secondary'
                      }`}></span>
                      {label}
                    </div>
                    <svg className={`w-3.5 h-3.5 transition-all duration-300 ${isActive ? 'text-text-primary dark:text-dark-text-primary opacity-100 translate-x-0' : 'text-text-secondary/50 dark:text-dark-text-secondary/50 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-text-primary dark:group-hover:text-dark-text-primary'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const SidebarContent = ({ sections, activeSection, onNavClick }) => {
  return (
    <nav className="flex flex-col px-4 py-8 gap-1.5 overflow-y-auto overflow-x-hidden no-scrollbar" role="navigation">
      {sections.map(({ id, label }) => {
        const isActive = activeSection === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => { e.preventDefault(); onNavClick(id); }}
            className={`group flex items-center justify-between py-2 text-[13.5px] transition-all duration-500
              ${isActive
                ? "text-text-primary dark:text-dark-text-primary font-medium"
                : "text-text-secondary dark:text-dark-text-secondary hover:text-text-primary dark:hover:text-dark-text-primary"
              }`}
            aria-current={isActive ? "page" : undefined}
          >
            <div className="flex items-center">
              <span className={`h-px transition-all duration-300 mr-3 ${
                isActive 
                  ? 'w-6 bg-text-primary dark:bg-dark-text-primary' 
                  : 'w-0 bg-transparent group-hover:w-3 group-hover:bg-text-secondary dark:group-hover:bg-dark-text-secondary'
              }`}></span>
              {label}
            </div>
            <svg className={`w-3.5 h-3.5 transition-all duration-300 ${isActive ? 'text-text-primary dark:text-dark-text-primary opacity-100 translate-x-0' : 'text-text-secondary/50 dark:text-dark-text-secondary/50 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-text-primary dark:group-hover:text-dark-text-primary'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        );
      })}
    </nav>
  );
};