import About from "./components/About";
import Experiences from "./components/Experiences";
import Footer from "./components/Footer";

import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ScrollToHomeButton from "./components/ScrollToHomeButton";

export default function App() {
  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <Home />
        <About />
        <Experiences />
        <Projects />
      </main>
      <ScrollToHomeButton />
      <Footer />
    </div>
  )
}
