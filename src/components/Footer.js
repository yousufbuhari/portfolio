export const Footer = () => (
  <footer className="border-t border-border dark:border-dark-border bg-bg dark:bg-dark-bg px-8 sm:px-12 md:px-16 py-6 transition-colors duration-200">
    <div className="section-content">
      <p className="text-sm text-text-muted dark:text-dark-text-muted text-center">
        ©{new Date().getFullYear()} · Built with{" "}
        <span className="text-red-400" aria-label="love">❤️</span>{" "}
        by{" "}
        <strong className="text-text-primary dark:text-dark-text-primary font-medium">Yousuf Buhari K M</strong>
      </p>
    </div>
  </footer>
);
