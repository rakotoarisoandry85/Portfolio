import { ArrowRight, Mail } from "lucide-react";
import img from "../../assets/Img.jpg";
import BlurText from "../ux/BlurText";
import { useNavigation } from "../../hooks/NavigationContext";
import AnimatedContent from "../ux/AnimatedContent";
import { useLanguage } from "../../hooks/LanguageContext";

const handleAnimationComplete = () => {
  console.log('Animation completed!');
};

function Home() {
    const { getSectionKey } = useNavigation();
    const animKey = getSectionKey("Home");
    const { t } = useLanguage();
    const highlights = [
      { id: 1, label: t("home.stack"), value: "React, Laravel, Symfony" },
      { id: 2, label: t("home.approach"), value: t("home.approachValue") },
      { id: 3, label: t("home.domains"), value: t("home.domainsValue") },
    ];
    
 return (
    <section id="Home" className="section-shell hero-section">
      <div className="hero-copy">
        <span className="eyebrow">{t("home.eyebrow")}</span>
         
        <h1>
          {t("home.greeting")} <span>{t("home.title")}</span>.
        </h1>
        
        <div id="home-blur-text">
          <BlurText
            key={`${animKey}`}
            text={t("home.description")}
            delay={200}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="text-9xl mb-8"
          />
        </div>
        

        <div className="hero-actions">
          <a href="#Projects" className="btn portfolio-button button-primary">
            {t("home.viewProjects")}
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </a>
          <a href="#Contact" className="btn portfolio-button button-secondary">
            {t("home.contact")}
            <Mail className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>

        <div className="highlight-row" id="Stacks">
          {highlights.map((item) => (
            <AnimatedContent
              key={`stack-card-${item.id}-${animKey}`}
              distance={60}
              direction="horizontal"
              reverse={true}
              duration={1.5}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.1}
              delay={0.4 * item.id}
            >
            <div key={item.label} className="highlight-item">
              <strong>{item.label}</strong>
              {item.value}
            </div>
            </AnimatedContent>
          ))}
        </div>
      </div>

      <div className="hero-media">
        <img src={img} alt="Portrait d'Andry" />
        <div className="hero-note">{t("home.tech")}</div>
      </div>
    </section>
  );
}

export default Home;

