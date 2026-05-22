import { ArrowRight, Mail } from "lucide-react";
import img from "../../assets/Img.jpg";
import BlurText from "../BlurText";
import { useNavigation } from "../../hooks/NavigationContext";
import AnimatedContent from "../AnimatedContent";

const handleAnimationComplete = () => {
  console.log('Animation completed!');
};

const highlights = [
  { id: 1, label: "Stack principale", value: "React, Laravel, Symfony" },
  { id: 2, label: "Approche", value: "Front, back et gestion projet" },
  { id: 3, label: "Domaines", value: "Web, APIs et bases de données" },
];

function Home() {
    const { getSectionKey } = useNavigation();
    const animKey = getSectionKey("Home");
    
  return (
    <section id="Home" className="section-shell hero-section">
      <div className="hero-copy">
        <span className="eyebrow">Développeur fullstack</span>
         
        <h1>
          Bonjour, je suis <span>Andry</span>.
        </h1>
        
        <div id="home-blur-text">
          <BlurText
            key={`${animKey}`}
            text="Ingénieur en Informatique de Gestion, spécialisé en Génie Logiciel et Intelligence Artificielle, je conçois des applications web solides avec React, Laravel et Symfony. Mon travail relie interfaces claires, APIsfiables et bases de données bien structurées pour répondre aux besoins réels des entreprises."
            delay={200}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="text-9xl mb-8"
          />
        </div>
        

        <div className="hero-actions">
          <a href="#Projects" className="btn portfolio-button button-primary">
            Voir mes projets
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </a>
          <a href="#Contact" className="btn portfolio-button button-secondary">
            Contactez-moi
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
        <div className="hero-note">Laravel · Symfony · React</div>
      </div>
    </section>
  );
}

export default Home;
