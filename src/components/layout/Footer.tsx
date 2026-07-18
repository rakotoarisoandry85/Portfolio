import { Github, Keyboard, Linkedin, Youtube } from "lucide-react"
import { useLanguage } from "../../hooks/LanguageContext"

const Footer = () => {
    const { t } = useLanguage();
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer" id="Footer">
            <div className="section-shell footer-shell">
            <aside className="footer-brand">
                <span className="brand-mark">
                    <Keyboard size={22} aria-hidden="true" />
                </span>
                <div>
                    <p className="footer-name">
                        ANDRY <span className="text-[var(--color-primary)]">DEV</span>
                    </p>
                    <p className="footer-copy">
                        Copyright © {year} - {t("footer.copyright")}
                    </p>
                </div>
            </aside>
            <nav aria-label={t("footer.followMe")}>
                <div className="footer-social">
                    <a href="https://github.com/rakotoarisoandry85" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <Github className="w-5 h-5" aria-hidden="true" />
                    </a>
                    <a href="https://www.linkedin.com/in/andry-rakotoarisoa-156a49238/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <Linkedin className="w-5 h-5" aria-hidden="true" />
                    </a>
                    <a href="https://www.youtube.com/@andrydev" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                        <Youtube className="w-5 h-5" aria-hidden="true" />
                    </a>
                </div>
            </nav>
            </div>
        </footer>
    )
}

export default Footer
