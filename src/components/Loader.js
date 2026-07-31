export const Loader = () => (
  <div
    id="loader"
    className="fixed inset-0 z-[99999] flex items-center justify-center bg-bg dark:bg-dark-bg transition-colors duration-300"
    role="status"
    aria-label="Loading"
  >
    <div className="flex items-center gap-[6px] text-accent">
      <div className="loader-bar" />
      <div className="loader-bar" />
      <div className="loader-bar" />
      <div className="loader-bar" />
      <div className="loader-bar" />
    </div>
  </div>
);