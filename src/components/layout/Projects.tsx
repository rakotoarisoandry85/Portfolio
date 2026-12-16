import { Github, Video } from "lucide-react";
import Title from "../ux/Title";
import AnimatedContent from "../ux/AnimatedContent";
import { useNavigation } from "../../hooks/NavigationContext";
import { useLanguage } from "../../hooks/LanguageContext";

import img7 from "../../assets/projects/7.png";
import img8 from "../../assets/projects/8.png";
import img9 from "../../assets/projects/9.png";
import img10 from "../../assets/projects/10.png";
import img11 from "../../assets/projects/11.png";
import img12 from "../../assets/projects/12.png";
import img13 from "../../assets/projects/13.png";
import img14 from "../../assets/projects/14.png";
import img15 from "../../assets/projects/15.png";
import img16 from "../../assets/projects/16.png";


const Projects = () => {
  const { getSectionKey } = useNavigation();
  const animKey = getSectionKey("Projects");
  const { t } = useLanguage();
  const projectsList = [
    {
      id: 1,
      title: t("projects.portfolio"),
      description: t("projects.portfolioDesc"),
      technologies: ["React", "Tailwind CSS", "TypeScript"],
      demoLink: "#",
      repoLink: "#",
      image: img10,
    },
    {
      id: 2,
      title: t("projects.thinkNatWeb"),
      description: t("projects.thinkNatDesc"),
      technologies: ["Symfony", "Bootstrap", "MySQL"],
      demoLink: "https://youtu.be/kYwdAiTJOWk",
      repoLink: "#",
      image: img11,
    },
    {
      id: 3,
      title: t("projects.chinaWeb"),
      description: t("projects.chinaDesc"),
      technologies: ["Symfony", "CSS", "MySQL"],
      demoLink: "https://youtu.be/hwK9rQuMPB4",
      repoLink: "#",
      image: img12,
    },
    {
      id: 4,
      title: t("projects.formafusionAgenda"),
      description: t("projects.formafusionAgendaDesc"),
      technologies: ["Laravel", "jQuery", "MySQL"],
      demoLink: "https://youtu.be/lhJYq9pvrdk",
      repoLink: "#",
      image: img7,
    },
    {
      id: 5,
      title: t("projects.formafusionLieu"),
      description: t("projects.formafusionLieuDesc"),
      technologies: ["Laravel", "JavaScript", "MySQL"],
      demoLink: "#",
      repoLink: "#",
      image: img8,
    },
    {
      id: 6,
      title: t("projects.formafusionCatalogue"),
      description: t("projects.formafusionCatalogueDesc"),
      technologies: ["Laravel", "jQuery", "MySQL"],
      demoLink: "#",
      repoLink: "#",
      image: img9,
    },
    {
      id: 7,
      title: t("projects.pokedex"),
      description: t("projects.pokedexDesc"),
      technologies: ["React", "Python", "FastAPI"],
      demoLink: "https://pokedex-fullstack-one.vercel.app",
      repoLink: "https://github.com/rakotoarisoandry85/pokedex-fullstack",
      image: img13,
    },
    {
      id: 8,
      title: t("projects.battleship"),
      description: t("projects.battleshipDesc"),
      technologies: ["React", "JavaScript", "CSS"],
      demoLink: "https://react-combat-naval.vercel.app/",
      repoLink: "https://github.com/rakotoarisoandry85/react_combat_naval.git",
      image: img14,
    },
    {
      id: 9,
      title: t("projects.landingpage"),
      description: t("projects.landingpageDesc"),
      technologies: ["React", "JavaScript", "CSS"],
      demoLink: "https://landing-page-robison.vercel.app",
      repoLink: "#",
      image: img15,
    },
    {
      id: 10,
      title: t("projects.appDigitalContract"),
      description: t("projects.appDigitalContractDesc"),
      technologies: [ "JavaScript", "CSS","FastAPI","Python","PHP"],
      demoLink: "#",
      repoLink: "#",
      image: img16,
    }
  ];

  return (
    <section className="section-shell" id="Projects">

      {/* ── Titre + intro ────────────────────────────────────────── */}
      <AnimatedContent
        key={`proj-header-${animKey}`}
        distance={60}
        direction="vertical"
        reverse={false}
        duration={1.5}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.1}
        delay={0}
      >
         <Title title={t("projects.title")} />
        <p className="section-intro">
          {t("projects.description")}
        </p>
      </AnimatedContent>

      {/* ── Grille de projets : cascade verticale ────────────────── */}
      <div className="projects-grid">
        {projectsList.map((project) => {
          const hasDemo = project.demoLink !== "#";
          const hasRepo = project.repoLink !== "#";

          return (
            <AnimatedContent
              key={`proj-card-${project.id}-${animKey}`}
              distance={60}
              direction="vertical"
              reverse={true}
              duration={1.5}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.1}
              delay={0.1 * project.id}
            >
              <article className="project-card">
                <img
                  src={project.image}
                  alt={`Capture du projet ${project.title}`}
                  className="project-image"
                />

                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <div className="tech-list">
                  {project.technologies.map((tech) => (
                    <span key={`${project.id}-${tech}`} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  {hasDemo ? (
                    <a
                      className="btn portfolio-button button-primary"
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Voir la démonstration de ${project.title}`}
                    >
                      Demo
                      <Video className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className="btn portfolio-button button-secondary is-disabled"
                      aria-disabled="true"
                    >
                      Demo
                      <Video className="w-4 h-4" aria-hidden="true" />
                    </span>
                  )}

                  {hasRepo ? (
                    <a
                      className="icon-link"
                      href={project.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Voir le code source de ${project.title}`}
                    >
                      <Github className="w-5 h-5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className="icon-link is-disabled"
                      aria-label={`Code source indisponible pour ${project.title}`}
                      aria-disabled="true"
                    >
                      <Github className="w-5 h-5" aria-hidden="true" />
                    </span>
                  )}
                </div>
              </article>
            </AnimatedContent>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;