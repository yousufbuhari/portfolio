import { SectionShell } from "./SectionShell";
import { useInView } from "../hooks/useInView";

// Languages & Frameworks
import icKotlin from "../assets/img/ic-kotlin.png";
import icJava from "../assets/img/ic-java.png";
import icJavascript from "../assets/img/ic-javascript.png";
import icHtml from "../assets/img/ic-html.png";
import icCss from "../assets/img/ic-css.png";
import icXML from "../assets/img/ic-xml.png";
import icJetpack from "../assets/img/ic-jetpack.png";
import icReact from "../assets/img/ic-react.png";
import icVite from "../assets/img/ic-vite.png";
import icTailwind from "../assets/img/ic-tailwind-css.png";

// Tools
import icAndroid from "../assets/img/ic-android-studio.png";
import icGit from "../assets/img/ic-git.png";
import icPostman from "../assets/img/ic-postman.png";
import icAntigravity from "../assets/img/ic-antigravity.png";
import icFirebase from "../assets/img/ic-firebase.png";
import icVsCode from "../assets/img/ic-vscode.png";
import icNetlify from "../assets/img/ic-netlify.png";

const LANGUAGES = [
  { name: "Kotlin", icon: icKotlin },
  { name: "Java", icon: icJava },
  { name: "XML", icon: icXML, className: "scale-125" },
  { name: "Jetpack Compose", icon: icJetpack },
  { name: "JavaScript", icon: icJavascript },
  { name: "HTML5", icon: icHtml },
  { name: "CSS3", icon: icCss },
  { name: "React 19", icon: icReact },
  { name: "Vite", icon: icVite },
  { name: "Tailwind CSS", icon: icTailwind },
];

const TOOLS = [
  { name: "Android Studio", icon: icAndroid },
  { name: "Git", icon: icGit },
  { name: "Postman", icon: icPostman },
  { name: "Firebase", icon: icFirebase },
  { name: "VS Code", icon: icVsCode },
  { name: "Antigravity", icon: icAntigravity },
  { name: "Netlify", icon: icNetlify, className: "scale-150" },
];

export const Skills = ({ sections, onNavClick }) => {
  const { ref, isVisible } = useInView();

  return (
    <SectionShell
      id="skills"
      title="Skills & Tools"
      subtitle="Learned by coding all night and debugging all day!"
      sections={sections}
      onNavClick={onNavClick}
    >
      <div ref={ref} className={`reveal ${isVisible ? "visible" : ""} space-y-8 w-full`}>
        <div>
          <p className="text-base font-semibold text-slate-500 dark:text-dark-text-muted tracking-tight mb-3">
            Languages & Frameworks
          </p>
          <div className="flex flex-wrap gap-2.5">
            {LANGUAGES.map(({ name, icon, className }) => (
              <div
                key={name}
                className="skill-chip flex items-center gap-2.5 px-4 py-2.5 rounded-xl
                  bg-bg-card dark:bg-dark-card
                  border border-border dark:border-dark-border
                  text-slate-800 dark:text-slate-200 text-sm font-medium
                  select-none cursor-default"
              >
                {icon && (
                  <img
                    src={icon}
                    alt={name}
                    className={`w-4 h-4 object-contain flex-shrink-0 ${className || ""}`}
                  />
                )}
                {name}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-base font-semibold text-slate-500 dark:text-dark-text-muted tracking-tight mb-3">
            Tools
          </p>
          <div className="flex flex-wrap gap-2.5">
            {TOOLS.map(({ name, icon, className }) => (
              <div
                key={name}
                className="skill-chip flex items-center gap-2.5 px-4 py-2.5 rounded-xl
                  bg-bg-card dark:bg-dark-card
                  border border-border dark:border-dark-border
                  text-slate-800 dark:text-slate-200 text-sm font-medium
                  select-none cursor-default"
              >
                {icon && (
                  <img
                    src={icon}
                    alt={name}
                    className={`w-4 h-4 object-contain flex-shrink-0 ${className || ""}`}
                  />
                )}
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
};