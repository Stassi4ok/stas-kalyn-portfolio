import { motion } from "framer-motion";
import { useEffect, useRef,  } from "react";
import { scrollToSection } from "../../utils/scrollToSection.js";
import {
  Shield,
  Code2,
  Rocket,
  GraduationCap,
} from "lucide-react";

import "./AboutSection.css";

export default function AboutSection() {
 const containerRef = useRef(null);

 useEffect(() => {
    const container = document.querySelector("main");

    if (!container) return;

    containerRef.current = container;
  })
  return (
    <section className="about-section">
      <div className="about-glow" />

     

      <div className="about-container">
        <div className="">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h1 className="about-title">
              I build <span>modern</span>
              <br />
              digital experiences.
            </h1>

            <div className="about-text">
              <p>
                I’m a Full Stack Developer with a degree in{" "}
                <span>Cybersecurity</span> and practical experience working in{" "}
                <span>cyber police</span> for 6 months.
              </p>

              <p>
                This background shaped my analytical mindset, attention to
                detail, and security-first approach to development.
              </p>

              <p>
                I build fast, scalable, and interactive web applications with
                clean code, smooth animations, and reliable backend
                architecture.
              </p>

              <p>
                I enjoy turning ideas into products that are not only
                functional, but also visually engaging and secure by design.
              </p>
            </div>

            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 30px rgba(139,92,246,0.7)",
              }}
              whileTap={{ scale: 0.96 }}
              className="about-btn"
              onClick={() => scrollToSection(containerRef.current, "contact")}
            >
              <Rocket />
              Let’s work together
            </motion.button>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="about-image-wrapper"
          >
            <div className="circle-one" />
            <div className="circle-two" />

          
          </motion.div>
        </div>

         

        {/* STATS */}
        <div className="stats-grid">
          <div className="stat-item">
            <GraduationCap size={40} />
            <div>
              <h4>Higher Education</h4>
              <p>Cybersecurity</p>
            </div>
          </div>

          <div className="stat-item">
            <Shield size={40} />
            <div>
              <h4>6 Months</h4>
              <p>In Cyber Police</p>
            </div>
          </div>

          <div className="stat-item">
            <Code2 size={40} />
            <div>
              <h4>10+</h4>
              <p>Projects Completed</p>
            </div>
          </div>

          <div className="stat-item">
            <Rocket size={40} />
            <div>
              <h4>100%</h4>
              <p>Passion & Dedication</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}