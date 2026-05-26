import Title from "../ux/Title";
import img from "../../assets/fotios-photos.jpg";
import { CalendarSync, LetterText, Paintbrush } from "lucide-react";
import AnimatedContent from "../ux/AnimatedContent";
import { useNavigation } from "../../hooks/NavigationContext";
import { useLanguage } from "../../hooks/LanguageContext";



function About() {
  const { getSectionKey } = useNavigation();
    const { t } = useLanguage();

  const aboutSections = [
    {
      id: 1,
      title: t("about.frontend"),
      description: t("about.frontendDesc"),
      icon: <LetterText size={24} />,
    },
    {
      id: 2,
      title: t("about.backend"),
      description: t("about.backendDesc"),
      icon: <CalendarSync size={24} />,
    },
    {
      id: 3,
      title: t("about.uiux"),
      description: t("about.uiuxDesc"),
      icon: <Paintbrush size={24} />,
    },
  ];

  // Cette clé change à chaque clic navbar vers "About",
  // ce qui force le remount de tous les AnimatedContent → animations rejouées.
  const animKey = getSectionKey("About");

  return (
    <section className="section-band" id="About">
      <div className="section-shell about-grid">
        <div className="about-media">
          <img src={img} alt="Espace de travail avec un ordinateur portable" />
        </div>

        <div>
          <AnimatedContent
            key={`about-header-${animKey}`}
            distance={100}
            direction="vertical"
            reverse={false}
            duration={2.5}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            scale={1}
            threshold={0.1}
            delay={0}
          >
            <Title title={t("about.title")} />
            <p className="section-intro">
              {t("about.description")}
            </p>
          </AnimatedContent>

          <div className="info-stack">
            {aboutSections.map((section) => (
              <AnimatedContent
                key={`about-card-${section.id}-${animKey}`}
                distance={100}
                direction="vertical"
                reverse={true}
                duration={1.5}
                ease="power3.out"
                initialOpacity={0}
                animateOpacity
                scale={1}
                threshold={0.1}
                delay={0.5 * section.id}
              >
                <article className="info-card">
                  <div className="info-icon" aria-hidden="true">
                    {section.icon}
                  </div>
                  <div>
                    <h3>{section.title}</h3>
                    <p>{section.description}</p>
                  </div>
                </article>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;