import Title from "../ux/Title";
import AnimatedContent from "../ux/AnimatedContent";
import { useNavigation } from "../../hooks/NavigationContext";

import imgCSS from "../../assets/techno/css.png";
import imgJS from "../../assets/techno/js.png";
import imgREACT from "../../assets/techno/react.png";
import imgHTML from "../../assets/techno/html.png";
import imgNODE from "../../assets/techno/node-js.png";
import imgTYPE from "../../assets/techno/typescript.svg";
import imgTAILWIND from "../../assets/techno/tailwind.png";
import imgPHP from "../../assets/techno/php.png";
import imgSYMFONY from "../../assets/techno/symfony.png";
import imgLARAVEL from "../../assets/techno/laravel.png";
import imgPYTHON from "../../assets/techno/python.png";
import imgDOCKER from "../../assets/techno/docker.png";

import thinknat from "../../assets/companies/Logo.png";
import dpe from "../../assets/companies/dpe.png";
import logoChine from "../../assets/companies/logoChine.png";
import upskill from "../../assets/companies/upskill.png";
import MoneyMaker from "../../assets/companies/MoneyMaker.png";
import bfm from "../../assets/companies/bfm.png";
import Basan from "../../assets/companies/Logo_Basan.png";

import { useLanguage } from "../../hooks/LanguageContext";

const Experiences = () => {
    const { getSectionKey } = useNavigation();
    const { t } = useLanguage();
    const animKey = getSectionKey("Experiences");

const skills = [
  {
    id: 1,
    name: t('skills.html.name'),
    image: imgHTML,
    description: t('skills.html.description'),
  },
  {
    id: 2,
    name: t('skills.css.name'),
    image: imgCSS,
    description: t('skills.css.description'),
  },
  {
    id: 3,
    name: t('skills.javascript.name'),
    image: imgJS,
    description: t('skills.javascript.description'),
  },
  {
    id: 4,
    name: t('skills.react.name'),
    image: imgREACT,
    description: t('skills.react.description'),
  },
  {
    id: 5,
    name: t('skills.nodejs.name'),
    image: imgNODE,
    description: t('skills.nodejs.description'),
  },
  {
    id: 6,
    name: t('skills.tailwind.name'),
    image: imgTAILWIND,
    description: t('skills.tailwind.description'),
  },
  {
    id: 7,
    name: t('skills.typescript.name'),
    image: imgTYPE,
    description: t('skills.typescript.description'),
  },
  {
    id: 8,
    name: t('skills.php.name'),
    image: imgPHP,
    description: t('skills.php.description'),
  },
  {
    id: 9,
    name: t('skills.laravel.name'),
    image: imgLARAVEL,
    description: t('skills.laravel.description'),
  },
  {
    id: 10,
    name: t('skills.symfony.name'),
    image: imgSYMFONY,
    description: t('skills.symfony.description'),
  },
  {
    id: 11,
    name: t('skills.python.name'),
    image: imgPYTHON,
    description: t('skills.python.description'),
  },
  {
    id: 12,
    name: t('skills.docker.name'),
    image: imgDOCKER,
    description: t('skills.docker.description'),
  },
];
    const experiencesList = [
        {
            id: 1,
            role: t("experiences.webDeveloper2"),
            company: t("experiences.basan"),
            period: t("experiences.basanPeriod"),
            description: [
                t("experiences.basanTask1"),
                t("experiences.basanTask2"),
                t("experiences.basanTask3"),
            ],
            image: Basan,
        },
        {
            id: 2,
            role: t("experiences.internDeveloper"),
            company: t("experiences.bfm"),
            period: t("experiences.bfmPeriod"),
            description: [
                t("experiences.bfmTask1"),
                t("experiences.bfmTask2"),
                t("experiences.bfmTask3"),
            ],
            image: bfm,
        },
        {
            id: 3,
            role: t("experiences.webDeveloper"),
            company: t("experiences.upskill"),
            period: t("experiences.upskillPeriod"),
            description: [
                t("experiences.upskillTask1"),
                t("experiences.upskillTask2"),
                t("experiences.upskillTask3"),
                t("experiences.upskillTask4"),
            ],
            image: upskill,
        },
        {
            id: 4,
            role: t("experiences.webDeveloper"),
            company: t("experiences.chinaEmbassy"),
            period: t("experiences.chinaEmbassyPeriod"),
            description: [
                t("experiences.chinaTask1"),
                t("experiences.chinaTask2"),
            ],
            image: logoChine,
        },
        {
            id: 5,
            role: t("experiences.internWeb"),
            company: t("experiences.dpe"),
            period: t("experiences.dpePeriod"),
            description: [
                t("experiences.dpeTask1"),
                t("experiences.dpeTask2"),
            ],
            image: dpe,
        },
        {
            id: 6,
            role: t("experiences.webDeveloper"),
            company: t("experiences.thinkNat"),
            period: t("experiences.thinkNatPeriod"),
            description: [
                t("experiences.thinkNatTask1"),
                t("experiences.thinkNatTask2"),
            ],
            image: thinknat,
        },
        {
            id: 7,
            role: t("experiences.siteManager"),
            company: t("experiences.moneyMaker"),
            period: t("experiences.moneyMakerPeriod"),
            description: [
                t("experiences.moneyMakerTask1"),
                t("experiences.moneyMakerTask2"),
            ],
            image: MoneyMaker,
        },
    ];

    return (
        <section className="section-shell" id="Experiences">

            {/* ── Titre + intro ─────────────────────────────────────── */}
            <AnimatedContent
                key={`exp-header-${animKey}`}
                distance={60}
                direction="vertical"
                reverse={false}
                duration={0.5}
                ease="power3.out"
                initialOpacity={0}
                animateOpacity
                scale={1}
                threshold={0.1}
                delay={0}
            >
                <Title title={t("experiences.title")} />
                <p className="section-intro">
                    {t("experiences.description")}
                </p>
            </AnimatedContent>

            <div className="experience-layout">

                {/* ── Skills panel : entrée depuis la gauche ────────── */}
                <AnimatedContent
                    key={`exp-skills-${animKey}`}
                    distance={80}
                    direction="horizontal"
                    reverse={false}
                    duration={1.5}
                    ease="power3.out"
                    initialOpacity={0}
                    animateOpacity
                    scale={1}
                    threshold={0.1}
                    delay={0.2}
                >
                    <aside className="skills-panel" aria-label="Technologies maîtrisées">
                        <div className="skills-grid">
                            {skills.map((skill) => (
                                <div key={skill.id} className="skill-tile tooltip " data-tip={skill.description}>
                                    <img src={skill.image} alt="" aria-hidden="true" />
                                    <span>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </aside>
                </AnimatedContent>

                {/* ── Cartes expériences : entrée en cascade depuis la droite */}
                <div className="experience-list-wrap">
                    {experiencesList.map((experience) => (
                        <AnimatedContent
                            key={`exp-card-${experience.id}-${animKey}`}
                            distance={80}
                            direction="horizontal"
                            reverse={true}
                            duration={1.5}
                            ease="power3.out"
                            initialOpacity={0}
                            animateOpacity
                            scale={1}
                            threshold={0.1}
                            delay={0.15 * experience.id}
                        >
                            <article className="project-card experience-card">
                                <div className="experience-header">
                                    <img
                                        src={experience.image}
                                        alt={`Logo ${experience.company}`}
                                        className="company-logo"
                                    />
                                    <div>
                                        <h3 className="experience-title">
                                            {experience.role}, {experience.company}
                                        </h3>
                                        <span className="experience-meta">{experience.period}</span>
                                    </div>
                                </div>
                                <ul className="experience-list">
                                    {experience.description.map((desc, index) => (
                                        <li key={index}>{desc}</li>
                                    ))}
                                </ul>
                            </article>
                        </AnimatedContent>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Experiences;