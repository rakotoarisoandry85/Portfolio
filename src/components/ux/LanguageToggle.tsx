import { Globe } from "lucide-react";
import { useLanguage } from "../../hooks/LanguageContext";


export default function LanguageToggle(): JSX.Element {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="theme-toggle-btn"
      aria-label={`Changer la langue (actuellement ${language.toUpperCase()})`}
      title={language === "fr" ? "Switch to English" : "Basculer vers le français"}
    >
      <Globe size={22} aria-hidden="true" />
      <span className="ml-1 text-sm font-medium">{language.toUpperCase()}</span>
    </button>
  );
}
