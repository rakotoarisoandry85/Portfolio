import { useState } from "react";
import { Keyboard, Menu, X } from "lucide-react";
import { useNavigation } from "../../hooks/NavigationContext";
import { useLanguage } from "../../hooks/LanguageContext";

import LanguageToggle from "../ux/LanguageToggle";
import ThemeToggle from "../ux/ThemeToggle";

function Navbar(): JSX.Element {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { navigateTo } = useNavigation();
  const { t } = useLanguage();

  const navLinks = [
    { id: "Home",        label: t("nav.home")      },
    { id: "About",       label: t("nav.about")     },
    { id: "Experiences", label: t("nav.experiences")  },
    { id: "Projects",    label: t("nav.projects")      },
    { id: "Contact",     label: t("nav.contact")   },
  ];

  const handleNavClick = (id: string): void => {
    navigateTo(id);
    setIsMobileMenuOpen(false);
  }

  return (
    <>
      <header className="site-header">
        <div className="nav-shell">

          {/* ── Logo ─────────────────────────────────────────────── */}
          <a href="#Home" className="brand-link" aria-label="Retour à l'accueil">
            <span className="brand-mark">
              <Keyboard size={22} aria-hidden="true" />
            </span>
            <span className="text-[var(--color-muted)]">
              ANDRY <span className="text-[var(--color-primary)]">DEV</span>
            </span>
          </a>

          {/* ── Liens desktop ────────────────────────────────────── */}
          <nav className="nav-links" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="nav-link"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* ── Actions droite ───────────────────────────────────── */}
          <div className="flex items-center gap-2">
            {/* Visible uniquement en desktop */}      
          
            <LanguageToggle />
            <ThemeToggle />
       
            {/* Burger mobile */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="icon-button"
              aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </header>

      {/* ── Menu mobile ──────────────────────────────────────────── */}
      <div
        id="mobile-navigation"
        className={`mobile-panel ${isMobileMenuOpen ? "is-open" : ""}`}
      >
        <nav aria-label="Navigation mobile">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="nav-link text-left"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Toggle aussi disponible dans le menu mobile */}
        <div className="px-4 py-2 border-t border-[var(--color-line)]">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

export default Navbar;
