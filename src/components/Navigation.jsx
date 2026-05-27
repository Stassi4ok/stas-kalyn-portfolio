import { useEffect, useRef, useState } from "react";
import { scrollToSection, sections} from "../utils/scrollToSection";

export default function Navigation() {
  const [activeSection, setActiveSection] = useState(0);

  

  const containerRef = useRef(null);

  // 🔥 attach scroll listener to MAIN container (not window)
  useEffect(() => {
    const container = document.querySelector("main");

    if (!container) return;

    containerRef.current = container;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;

      sections.forEach((section, index) => {
        const el = document.getElementById(section.id);
        if (!el) return;

        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;

        const middle = scrollTop + containerHeight / 2;

        if (middle >= top && middle < bottom) {
          setActiveSection(index);
        }
      });
    };

    container.addEventListener("scroll", handleScroll);

    handleScroll(); // init

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-6">
      {sections.map((section, index) => {
        const isActive = activeSection === index;

        return (
          <button
            key={section.id}
            onClick={() => scrollToSection(containerRef.current, section.id)}
            className="group relative flex items-center justify-end"
          >
            {/* label */}
            <span
              className={`
                absolute right-10
                text-sm uppercase tracking-[0.25em]
                transition-all duration-300
                opacity-0 translate-x-3
                group-hover:opacity-100 group-hover:translate-x-0
                ${isActive ? "text-violet-300" : "text-white/40"}
              `}
            >
              {section.label}
            </span>

            {/* dot */}
            <div
              className={`
                transition-all duration-300 rounded-full
                ${
                  isActive
                    ? "w-4 h-4 bg-violet-400 shadow-[0_0_25px_rgba(167,139,250,0.9)]"
                    : "w-3 h-3 bg-white/30 hover:bg-white/70"
                }
              `}
            />
          </button>
        );
      })}
    </div>
  );
}

