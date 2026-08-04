import { useState, useEffect } from "react";
import { useInView } from "../hooks/useInView";
import { SectionShell } from "./SectionShell";
import emailjs from "@emailjs/browser";

/* ── Toast (pure React) ──────────────────────────────────────── */
const Toast = ({ message, type, onClose }) => {
  const [mounted, setMounted] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t0 = setTimeout(() => setMounted(true), 10);
    const t1 = setTimeout(() => setExiting(true), 3000);
    const t2 = setTimeout(() => onClose(), 3300);
    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="alert"
      aria-live="polite"
      className={`${!mounted || exiting ? "opacity-0 scale-95 translate-y-2" : "opacity-100 scale-100 translate-y-0"}
        transition-all duration-300 ease-out
        flex items-center justify-start px-4 py-3 rounded-xl border w-full
        text-sm font-medium
        ${type === "success"
          ? "bg-green-50/90 dark:bg-green-950/90 backdrop-blur-md border-green-200 dark:border-green-800 text-green-700 dark:text-green-400"
          : "bg-red-50/90 dark:bg-red-950/90 backdrop-blur-md border-red-200 dark:border-red-800 text-red-600 dark:text-red-400"
        }`}
    >
      {message}
    </div>
  );
};

const FieldError = ({ error }) => {
  const [displayError, setDisplayError] = useState(error);

  useEffect(() => {
    if (error) setDisplayError(error);
  }, [error]);

  return (
    <div
      className={`grid transition-all duration-300 ease-in-out ${
        error ? "grid-rows-[1fr] opacity-100 mt-1.5" : "grid-rows-[0fr] opacity-0 mt-0"
      }`}
    >
      <div className="overflow-hidden">
        <p className="text-xs text-red-500 pl-1">{displayError}</p>
      </div>
    </div>
  );
};

const INITIAL = { name: "", email: "", message: "" };

export const Contact = ({ sections, onNavClick }) => {
  const { ref, isVisible } = useInView();

  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSub] = useState(false);
  const [toast, setToast] = useState(null);
  const toastKey = { current: 0 };

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      const timer = setTimeout(() => setErrors({}), 2000);
      return () => clearTimeout(timer);
    }
  }, [errors]);

  const update = (field, val) => {
    setForm((p) => ({ ...p, [field]: val }));
    if (errors[field]) {
      setErrors((p) => ({ ...p, [field]: null }));
    }
  };

  const showToast = (message, type) => {
    toastKey.current += 1;
    setToast({ message, type, key: toastKey.current });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Please fill in your name.";
    if (!form.email.trim()) newErrors.email = "Please provide your email.";
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) newErrors.email = "Please provide a valid email.";
    if (!form.message.trim()) newErrors.message = "Please write a message.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSub(true);
    try {
      const templateParams = {
        name: form.name,
        email: form.email,
        message: form.message,
        year: new Date().getFullYear(),
      };

      const response = await emailjs.send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        templateParams,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      );
      
      if (response.status === 200) {
        setForm(INITIAL);
        showToast("Message sent successfully!", "success");
      } else {
        console.error("Email sending failed with status:", response.status);
        console.error("Response text:", response.text);
        showToast("Failed to send message. Please try again.", "error");
      }
    } catch (err) {
      console.error("Email sending error:", err);
      const errorMessage = "Something went wrong. Please try again.";
      showToast(errorMessage, "error");
    } finally {
      setSub(false);
    }
  };

  return (
    <SectionShell
      id="connect"
      title="Contact"
      subtitle="Got an idea, a project, or a quick question? My inbox is open!"
      sections={sections}
      onNavClick={onNavClick}
    >
      <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} w-full`}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-3xl" noValidate>
          <div className="relative">
            <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              placeholder="Let's start with your name"
              onChange={(e) => update("name", e.target.value)}
              required
              className={`block w-full border-2 px-4 py-3 !rounded-xl text-sm outline-none focus:outline-none focus-visible:outline-none transition-all duration-200 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-0 ${
                errors.name
                  ? 'border-red-300 dark:border-red-900/50 bg-red-50 dark:bg-red-900/10 focus:border-red-500'
                  : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 focus:bg-white dark:focus:bg-white/10 focus:border-accent dark:focus:border-accent'
              }`}
            />
            <FieldError error={errors.name} />
          </div>

          <div className="relative">
            <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              placeholder="Where should I send my reply?"
              onChange={(e) => update("email", e.target.value)}
              required
              className={`block w-full border-2 px-4 py-3 !rounded-xl text-sm outline-none focus:outline-none focus-visible:outline-none transition-all duration-200 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-0 ${
                errors.email
                  ? 'border-red-300 dark:border-red-900/50 bg-red-50 dark:bg-red-900/10 focus:border-red-500'
                  : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 focus:bg-white dark:focus:bg-white/10 focus:border-accent dark:focus:border-accent'
              }`}
            />
            <FieldError error={errors.email} />
          </div>

          <div className="relative">
            <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              placeholder="Say hello, pitch an idea, ask a question, or send a meme. I'm listening!"
              onChange={(e) => update("message", e.target.value)}
              required
              className={`block w-full border-2 px-4 py-3 !rounded-xl text-sm outline-none focus:outline-none focus-visible:outline-none transition-all duration-200 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none focus:ring-0 ${
                errors.message
                  ? 'border-red-300 dark:border-red-900/50 bg-red-50 dark:bg-red-900/10 focus:border-red-500'
                  : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 focus:bg-white dark:focus:bg-white/10 focus:border-accent dark:focus:border-accent'
              }`}
            />
            <FieldError error={errors.message} />
          </div>

          <div className="pt-2 flex flex-col gap-4">
            <button
              type="submit"
              id="contact-submit-btn"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-accent hover:bg-accent-hover text-white
                font-semibold text-sm transition-colors duration-150
                disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-1.5 h-5">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 transform rotate-45 -mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Send Message
                </span>
              )}
            </button>
            {toast && (
              <Toast
                key={toast.key}
                message={toast.message}
                type={toast.type}
                onClose={() => setToast(null)}
              />
            )}
          </div>
        </form>
      </div>
    </SectionShell>
  );
};