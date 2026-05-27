import FuturisticBackground from "../FuturisticBackground";
import TypingLoop from '../TypingLoop'
function HeroSection() {
  return (
    <section className=" min-h-screen overflow-hidden grid-container">
      {/* BACKGROUND */}
      <FuturisticBackground />

      {/* CONTENT */}
      <div className="relative z-10  flex items-center min-h-screen grid-content">
        <div className="max-w-4xl">
            <h1 className="text-5xl font-bold text-white">Hi, I'm <samp className="decoration-text">Stas</samp></h1>
          <TypingLoop/>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;