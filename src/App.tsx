import About from "./components/layout/About";
import Experiences from "./components/layout/Experiences";
import Footer from "./components/layout/Footer";

import Home from "./components/layout/Home";
import Navbar from "./components/layout/Navbar";
import Projects from "./components/layout/Projects";
import ScrollToHomeButton from "./components/ux/ScrollToHomeButton";
import { LanguageProvider } from "./hooks/LanguageContext";
import { NavigationProvider } from "./hooks/NavigationContext";
import { ThemeProvider } from "./hooks/ThemeContext";

export default function App() {
  return (
    <div className="page-shell">
    <ThemeProvider>
      <LanguageProvider>
        <NavigationProvider> 
          <Navbar />
          <main>
            <Home />
            <About />
            <Experiences />
            <Projects />
          </main>
          <ScrollToHomeButton />
          <Footer />
        </NavigationProvider>
      </LanguageProvider>
    </ThemeProvider>
    </div>
  )
}
