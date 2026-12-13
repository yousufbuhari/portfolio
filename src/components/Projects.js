import { useState, useEffect } from "react";
import { SectionShell } from "./SectionShell";
import { useInView } from "../hooks/useInView";
import appLogo1 from "../assets/img/ic-jusride.png";
import appLogo2 from "../assets/img/ic-moneymate.png";
import appLogo3 from "../assets/img/ic-youcallme.png";
import justBuyCyclesLogo from "../assets/img/ic-justbuycycles.png";
import chooseMyBicycleLogo from "../assets/img/ic-choosemybicycle.png";
const appLogo4 = "/favicon.png";

/**
 * Array containing all portfolio projects.
 * Each project includes details such as description, tags, features, and links.
 */
const PROJECTS = [
  {
    id: 1,
    logo: appLogo1,
    title: "Jus Ride (Android App)",
    tagline: "Complete cycling community platform for riders",
    shortDescription:
      "A production-grade Android application for cyclists with features including vehicle maintenance, ride planning, group rides, and community-focused functionality.",
    fullDescription:
      "Jus Ride is a comprehensive Android application for cyclists with 1,000+ downloads on Google Play. Maintained and scaled this production-grade app, which features vehicle maintenance, ride planning, group rides, accessories, rewards, and a community focus. Built with Kotlin, XML, and MVVM architecture, the app integrates various SDKs and services for a rich user experience.",
    tags: ["Kotlin", "XML", "MVVM", "Room Database", "Retrofit", "OkHttp", "Firebase", "Ola Maps", "PayU", "ML Kit OCR", "MoEngage"],
    features: [
      "Core Development: Developed and maintained Android features using Kotlin, XML, MVVM architecture, and Room Database.",
      "Third-Party Integrations: Integrated Firebase Authentication, Analytics, Cloud Messaging, Crashlytics, and MoEngage.",
      "Location & Payments: Implemented location-based services using Ola Maps and secure payment workflows using PayU SDKs.",
      "Document Processing: Integrated ML Kit OCR and iText PDF processing for document scanning and PDF-related functionality.",
      "Backend Communication: Implemented reliable backend communication using Retrofit and OkHttp for REST API integration.",
      "Deep Linking: Configured deep links to seamlessly route users from external sources directly to specific in-app screens."
    ],
    challenges: [
      "Location & Mapping: Optimizing background GPS location tracking and route rendering without draining battery.",
      "Offline Persistence: Syncing offline ride data using Room DB and Retrofit when network connectivity is restored."
    ],
    link: {
      type: "playstore",
      url: "https://play.google.com/store/apps/details?id=com.milespeak.jusridemobile",
      label: "View on Play Store",
    },
  },
  {
    id: 2,
    logo: appLogo2,
    title: "MoneyMate (Android App)",
    tagline: "Offline-first personal finance and expense tracking application",
    shortDescription:
      "An offline-first personal finance app for managing income, expenses, and financial insights with interactive dashboards and biometric authentication.",
    fullDescription:
      "MoneyMate is a modern and responsive personal finance and expense tracking application built using Kotlin, Jetpack Compose, and Material Design 3. It features interactive financial dashboards with dynamic charts and custom filters for income and expense analysis, and includes multi-language localization to improve accessibility for users across different regions.",
    tags: ["Kotlin", "Jetpack Compose", "Material Design 3", "MVVM", "Room Database", "StateFlow", "Coil"],
    features: [
      "Modern UI: Built modern and responsive user interfaces using Kotlin, Jetpack Compose, and Material Design 3.",
      "Offline-First Architecture: Engineered a completely offline experience using Room Database and StateFlow for seamless, reactive local data management without needing an internet connection.",
      "Localization: Implemented multi-language localization to improve accessibility for users across different regions.",
      "Security: Secured application access and financial data using native biometric authentication.",
      "Interactive Dashboards: Developed interactive financial dashboards with dynamic charts and custom filters for income and expense analysis."
    ],
    challenges: [
      "Reactive Data Flow: Ensuring seamless and reactive local data management using Room Database and StateFlow.",
      "Security & Privacy: Integrating native biometric authentication to securely protect user financial data."
    ],
    link: {
      type: "github",
      url: "https://github.com/yousufbuhari/moneymate",
      label: "View on GitHub",
    },
    apkLink: {
      url: "https://github.com/yousufbuhari/moneymate/releases/tag/v1.0.0",
      label: "Download APK",
    },
  },
  {
    id: 5,
    logo: justBuyCyclesLogo,
    title: "JustBuyCycles (Shopify)",
    tagline: "Shopify Online Store 2.0 storefront, custom templates & automated theme CI/CD",
    shortDescription:
      "Shopify Online Store 2.0 storefront featuring custom premium-bike & e-bicycle templates, synced discount badges, frame-size/price filters, Judge.me reviews, and Bitbucket Pipelines deploys.",
    fullDescription:
      "Built and maintained Shopify Online Store 2.0 features for JustBuyCycles (shopify-jbc-live). Developed custom Liquid sections and JSON templates for premium bikes, e-bicycles, tabbed product pages, and comparison views, synchronized collection-to-product discount badges, implemented frame-size/price/in-stock filters, added cart coupon & payment controls, and automated live theme deployments via Shopify CLI and Bitbucket Pipelines.",
    tags: [
      "Shopify Online Store 2.0",
      "Liquid",
      "JSON Templates",
      "Metafields",
      "JavaScript (ES6)",
      "HTML5",
      "CSS3",
      "Judge.me",
      "Shopify CLI",
      "Bitbucket Pipelines",
    ],
    features: [
      "Custom Templates & Tech Specs: Built and optimized premium-bike, e-bicycle, tabbed-product, and comparison templates with dedicated tech-spec imagery, modular Liquid sections, and clickable homepage category cards.",
      "Collection Filtering & Pricing Sync: Synchronized discount percentage badges between collection and product pages, implemented frame-size filter grouping, conditional price filters, and enforced in-stock filtering for ad landing routes.",
      "Promotions & Reviews: Converted homepage deal popups into configurable Online Store 2.0 sections, integrated Judge.me ratings/reviews, and built customer review modals and offer highlights.",
      "Cart, Pincode & Payment Rules: Added in-cart discount coupon handling (including no_discount validation), payment dropdown controls, empty pincode validation fixes, and AMC shipping error UI.",
      "Automated Theme CI/CD: Configured Bitbucket Pipelines (Node 20 + @shopify/cli) to push live theme updates on main branch merges.",
    ],
    challenges: [
      "Badge & Filter Accuracy: Synchronizing dynamic discount percentages across collection cards and product pages while ensuring in-stock and conditional price filters loaded reliably.",
      "Validation & Theme Conflict Resolution: Fixing empty pincode edge cases, resolving live theme editor pull conflicts, and keeping mobile deal popups compact without hurting UX.",
    ],
    link: {
      type: "website",
      url: "https://justbuycycles.com/",
      label: "View Storefront",
    },
  },
  {
    id: 6,
    logo: chooseMyBicycleLogo,
    title: "ChooseMyBicycle (Shopify)",
    tagline: "Shopify Online Store 2.0 storefront, cross-store migration & Safari fixes",
    shortDescription:
      "Shopify Online Store 2.0 storefront with /serviceathome cross-store migration, pre-order & coupon rules, Safari Flickity/variant fixes, Judge.me reviews, and Bitbucket Pipelines deploys.",
    fullDescription:
      "Developed and migrated Shopify Online Store 2.0 storefront experiences for ChooseMyBicycle (shopify-cmb-live). Migrated the /serviceathome storefront pages and templates into the primary CMB store, engineered pre-order shipping and cart coupon/payment controls, resolved cross-browser Safari Flickity and product-variant bugs, integrated Judge.me reviews, and automated live theme deployments with Bitbucket Pipelines.",
    tags: [
      "Shopify Online Store 2.0",
      "Liquid",
      "JSON Templates",
      "Metafields",
      "JavaScript (ES6)",
      "HTML5",
      "CSS3",
      "Judge.me",
      "Shopify CLI",
      "Bitbucket Pipelines",
    ],
    features: [
      "Cross-Store /serviceathome Migration: Migrated the /serviceathome pages, sections, and JSON templates from a separate Shopify store into the primary ChooseMyBicycle storefront.",
      "Pre-Order, Coupon & Delivery Logic: Implemented pre-order shipping logic, in-cart discount coupon handling (no_discount support), payment dropdown options, and same-day delivery sub-header messaging.",
      "Dynamic Storefront Sections: Built dynamic featured-product sections, frame-size filter grouping, Monsoon Sale price filters, and configurable Online Store 2.0 deal popups.",
      "Reviews & Product UX: Integrated Judge.me ratings/reviews, customer review modals/accordions, offer highlights, and refined desktop nav hover delays and sidebar filter behavior.",
      "Automated Theme CI/CD: Configured Bitbucket Pipelines (Node 20 + @shopify/cli) to deploy live Shopify theme updates directly from main.",
    ],
    challenges: [
      "Safari Cross-Browser Debugging: Fixing Safari-specific Flickity slider white-space/lag rendering bugs, product form initialization failures, and color-swatch preview image updates.",
      "Cross-Store Template Migration: Migrating /serviceathome templates and section dependencies cleanly between Shopify stores while resolving live theme pull conflicts.",
    ],
    link: {
      type: "website",
      url: "https://choosemybicycle.com/",
      label: "View Storefront",
    },
  },
  {
    id: 3,
    logo: appLogo3,
    title: "YouCallMe (Web App)",
    tagline: "Privacy-focused communication platform",
    shortDescription:
      "A privacy-focused communication platform that connects finders of lost items with owners using QR codes, without exposing private phone numbers.",
    fullDescription:
      "YouCallMe is a responsive, privacy-focused web platform built using React 19, Vite, and Tailwind CSS. It connects finders of vehicles or personal items with their owners without exposing private phone numbers. The platform integrates QR code scanning, secure OTP-based authentication, and features dynamic public profile pages with optimized SEO and social-sharing metadata.",
    tags: ["React 19", "Vite", "Tailwind CSS", "Axios", "React Router", "Framer Motion", "React Context API"],
    features: [
      "Responsive Web Platform: Built a responsive web platform using React 19, Vite, and Tailwind CSS.",
      "Secure Authentication: Implemented secure OTP-based authentication with Axios interceptors for token and session management.",
      "QR Code Integration: Integrated QR code scanning using react-qr-code and html5-qrcode.",
      "SEO & Social Sharing: Built dynamic public profile pages with react-helmet-async for SEO optimization and social-sharing metadata.",
      "State & Animations: Implemented global state management using React Context API and improved user experience with Framer Motion animations."
    ],
    challenges: [
      "State Management: Implementing efficient global state management using React Context API.",
      "SEO Optimization: Ensuring dynamic public profile pages are properly indexed and optimized for search engines using react-helmet-async."
    ],
    link: {
      type: "website",
      url: "https://www.youcallme.in/",
      label: "View on Website",
    },
  },
  {
    id: 4,
    logo: appLogo4,
    title: "Yousuf Buhari K M | Portfolio",
    tagline: "Personal portfolio website built with React & Tailwind CSS",
    shortDescription:
      "A responsive single-page portfolio built with React and Tailwind CSS featuring section switching and dark mode.",
    fullDescription:
      "An interactive portfolio website designed and developed from the ground up using React and Tailwind CSS. It features a clean sidebar layout inspired by modern developer portfolios, smooth section switching without long vertical scroll, light/dark theme toggling, and an integrated EmailJS contact form.",
    tags: ["React.js", "Tailwind CSS", "EmailJS", "JavaScript", "HTML5", "CSS3", "SEO"],
    features: [
      "View-Based Navigation: Fast section switching with URL hash & browser history support.",
      "SEO Optimized: Pre-configured metadata and Open Graph tags for search engine visibility and social sharing.",
      "Light & Dark Theme Toggle: Full dark mode support with localStorage persistence and adaptive cards.",
      "EmailJS Contact Form: Direct email sending integration with inline toast alerts.",
      "Responsive Sidebar Layout: Mobile drawer menu and desktop sticky sidebar for seamless browsing."
    ],
    challenges: [
      "Design System & Components: Building a custom light/dark design system without heavy UI libraries.",
      "Performance Optimization: Keeping bundle sizes under 85 KB by replacing heavy third-party packages."
    ],
    link: {
      type: "github",
      url: "https://github.com/yousufbuhari/portfolio",
      label: "View on GitHub",
    },
  },
];

/**
 * ProjectCard Component
 * 
 * Renders an individual project summary as a card.
 * Triggers a callback to view full project details when clicked.
 */
const ProjectCard = ({ project, index, onSelect }) => {
  const { ref, isVisible } = useInView({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? "visible" : ""} reveal-delay-${index + 1}`}
    >
      <div
        onClick={() => onSelect(project)}
        className="project-card bg-bg-card dark:bg-dark-card border border-border dark:border-dark-border
          rounded-xl p-6 flex flex-col gap-3 h-full cursor-pointer transition-colors duration-200"
      >
        <div className="flex items-start gap-3">
          <img
            src={project.logo}
            alt={`${project.title} logo`}
            className="w-8 h-8 rounded-lg object-contain flex-shrink-0 mt-0.5"
          />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
            {project.title}
          </h3>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
          {project.shortDescription}
        </p>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(project);
          }}
          id={`project-learn-more-${project.id}`}
          className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors text-left pt-1"
        >
          Learn More...
        </button>
      </div>
    </div>
  );
};

/**
 * ProjectDetailView Component
 * 
 * Renders the full details of a selected project, including:
 * - Full description
 * - Tech stack tags
 * - Features and challenges list
 * - Link to live project or source code
 */
const ProjectDetailView = ({ project, onBack }) => {
  return (
    <div className="space-y-6 w-full animate-subtle-fade origin-top">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors mb-2"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7 7-7" />
        </svg>
        Back to projects
      </button>

      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
        {project.title}
      </h2>
      <p className="text-lg font-medium text-slate-600 dark:text-slate-400 leading-relaxed">
        {project.tagline}
      </p>

      <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        {project.fullDescription}
      </p>

      <div className="pt-2">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-3">
          Tech Stack
        </h3>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-sm px-3.5 py-1.5 rounded-lg
                bg-bg-card dark:bg-dark-card
                border border-border dark:border-dark-border
                text-slate-800 dark:text-slate-200 font-medium shadow-card dark:shadow-dark-card"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-3">
            Features
          </h3>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {project.features.map((feat, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 flex-shrink-0" />
                {feat}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-3">
            Challenges
          </h3>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {project.challenges.map((chal, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 flex-shrink-0" />
                {chal}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-4 flex flex-wrap items-center gap-3">
        {project.link && (
          <a
            href={project.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg
              bg-accent hover:bg-accent-hover text-white text-sm font-semibold
              shadow-sm hover:shadow transition-all duration-150"
          >
            {project.link.label}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}

        {project.apkLink && (
          <a
            href={project.apkLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg
              border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-800
              text-slate-800 dark:text-slate-200 text-sm font-semibold
              hover:bg-slate-100 dark:hover:bg-zinc-700 transition-colors duration-150"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {project.apkLink.label || "Download APK"}
          </a>
        )}
      </div>
    </div>
  );
};

/**
 * Projects Section Component
 * 
 * Main container for the projects section.
 * Manages the state between showing the grid of all projects and the detailed view of a single project.
 */
export const Projects = ({ sections, onNavClick }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const { ref: headRef } = useInView();

  useEffect(() => {
    const handlePopState = (e) => {
      if (e.state && e.state.projectId) {
        const proj = PROJECTS.find((p) => p.id === e.state.projectId);
        if (proj) setSelectedProject(proj);
      } else {
        setSelectedProject(null);
      }
    };
    
    if (window.history.state && window.history.state.projectId) {
      const proj = PROJECTS.find((p) => p.id === window.history.state.projectId);
      if (proj) setSelectedProject(proj);
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleSelectProject = (project) => {
    window.history.pushState({ projectId: project.id }, "", window.location.href);
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleBack = () => {
    if (window.history.state && window.history.state.projectId) {
      window.history.back();
    } else {
      setSelectedProject(null);
    }
  };

  return (
    <SectionShell
      id="projects"
      title={selectedProject ? "" : "Projects"}
      subtitle={selectedProject ? "" : "A lot of ideas, but some are still under construction!"}
      sections={sections}
      onNavClick={(id) => {
        setSelectedProject(null);
        onNavClick?.(id);
      }}
    >
      {selectedProject ? (
        <ProjectDetailView
          project={selectedProject}
          onBack={handleBack}
        />
      ) : (
        <div ref={headRef} className="animate-subtle-fade origin-top w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROJECTS.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onSelect={handleSelectProject}
              />
            ))}
          </div>
        </div>
      )}
    </SectionShell>
  );
};
