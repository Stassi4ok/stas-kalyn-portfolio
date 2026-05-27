// App.jsx

import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import ProjectSection from "./components/sections/ProjectSection";
import ContactMeSection from "./components/sections/ContactMeSection";

import Navigation from "./components/Navigation";

import "./App.css";

function App() {
  return (
    <>
      <Navigation />

      <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
        <section id="hero" className="snap-start">
          <HeroSection />
        </section>

        <section id="about" className="snap-start">
          <AboutSection />
        </section>

        <section id="projects" className="snap-start">
          <ProjectSection />
        </section>

        <section id="contact" className="snap-start">
          <ContactMeSection />
        </section>
      </main>
    </>
  );
}

export default App;