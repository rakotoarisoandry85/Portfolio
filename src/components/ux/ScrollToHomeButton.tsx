import { ArrowUpToLine } from "lucide-react";
import { useEffect, useState } from "react";

const ScrollToHomeButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 420);
    };

    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToHome = () => {
    document.getElementById("Home")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <button
      type="button"
      className={`scroll-home-button ${isVisible ? "is-visible" : ""}`}
      onClick={scrollToHome}
      aria-label="Retour à l'accueil"
    >
      <ArrowUpToLine size={22} aria-hidden="true" />
    </button>
  );
};

export default ScrollToHomeButton;
