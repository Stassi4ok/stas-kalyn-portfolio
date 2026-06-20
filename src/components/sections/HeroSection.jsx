import FuturisticBackground from "../FuturisticBackground";
import MyCVButton from "../MyCVButton"
import TypingLoop from '../TypingLoop'
import mePNG from "../../assets/me.png"
import "./HeroSection.css"
function HeroSection() {
  return (
    <section className=" min-h-screen overflow-hidden grid-container">
      {/* BACKGROUND */}
      <FuturisticBackground />

      {/* CONTENT */}
      <div className="relative z-10 min-h-screen grid-content hero">
        <div className="max-w-4xl hero-text">
            <h1 className="text-5xl font-bold text-white">Hi, I'm <samp className="decoration-text">Stas</samp></h1>
          <TypingLoop/>
          <MyCVButton/>
        </div>

        <div className="hero-image-wrapper">
          <div className="glow"></div>
          <img src={mePNG} className="avatar"/>
          <div className="avatar-circle"></div>

        </div>
      </div>

    </section>
  );
}

export default HeroSection;