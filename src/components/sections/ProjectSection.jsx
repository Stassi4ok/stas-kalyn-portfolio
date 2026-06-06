
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Code2, Globe, Layers3, ShieldCheck, Smartphone, Zap } from "lucide-react";

import imgClothingStore from "../../assets/ClothingStore.png";
import imgEcommerceProject from "../../assets/EcommerceProject.png";
import imgStudentInformationSystem from "../../assets/StudentInformationSystem.png";
const projects = [
  { title: "Clothing Store", img: imgClothingStore, link:"https://stassi4ok.github.io/Clothing-store/#home" },
  { title: "E-commerce", img: imgEcommerceProject, link:"https://stassi4ok.github.io/e-commerce/"},
  { title: "Student System", img: imgStudentInformationSystem, link:"https://stassi4ok.github.io/frontend/" },

];

// =========================
// STAGE (AllCards)
// =========================
function AllCards({ mouseX, mouseY, children }) {
  // 🎯 інтенсивність руху сцени
  const rotateY = useSpring(
    useTransform(mouseX, [-300, 300], [-10, 10]),
    { stiffness: 80, damping: 20 }
  );

  const rotateX = useSpring(
    useTransform(mouseY, [-300, 300], [10, -10]),
    { stiffness: 80, damping: 20 }
  );

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        perspective: 1400,
      }}
      initial={{ opacity: 0, scale: 0.6, rotateX: 10 }}
      whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
      }}

    >
      <motion.div
        className="relative"
        style={{
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
        }}
      >
       

        {children}
      </motion.div>
    </motion.div>
  );
}
// =========================
// CARD
// =========================
function ProjectCard({ project, index }) {
  const angle = (index / projects.length) * Math.PI * 2;
  const radius = 250;

  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;


  // 🎯 напрямок до центру (look-at)
  const rotateY = -Math.cos(angle) * 3;
  const rotateX = -Math.sin(angle) * 3;

  return (
    <motion.div
      className="absolute "
      style={{
        left: "50%",
        top: "50%",
        x,
        y,
        transformStyle: "preserve-3d",

      }}

    >
      <a
  href={project.link}
  target="_blank"
  rel="noopener noreferrer"
  className="
    w-[200px]
    rounded-3xl
    flex flex-col
    items-center
    text-center
    cursor-pointer
    transition-all duration-300
    hover:scale-[1.03]
    hover:border-violet-400/40
    hover:shadow-[0_0_40px_rgba(168,85,247,0.45)]
  "
  style={{
    transform: `
      translate(-50%, -50%)
      translateZ(120px)
      rotateY(${rotateY}deg)
      rotateX(${rotateX}deg)
    `,
  }}
>
  <div className="w-full aspect-[4/3] overflow-hidden rounded-t-lg ">
    <img
      src={project.img}
      className="w-full h-full object-cover"
      alt={project.title}
    />
  </div>

  <h3 className="mt-3 text-lg font-semibold text-white text-center">
    {project.title}
  </h3>
</a>
    </motion.div>
  );
}

// =========================
// MAIN
// =========================
export default function ProjectSection() {
  const ref = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      className="
        relative
        min-h-screen
        flex
        items-center
        justify-center
        text-white
        overflow-hidden
      "
    >
      {/* center text */}
      <div className="relative z-20 text-center">
        <h2 className="text-6xl font-black">
          Projects
        </h2>
        
      </div>

      {/* 3D stage */}
      <AllCards mouseX={mouseX} mouseY={mouseY}>
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </AllCards>
    </section>
  );
}