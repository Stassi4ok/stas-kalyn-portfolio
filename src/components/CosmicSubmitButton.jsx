import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

import "./CosmicSubmitButton.css";

export default function CosmicSubmitButton({ success }) {
  const [content, setContent] = useState("Send");

  useEffect(() => {
    if (success) {
      setContent("Message sent");
    }
  }, [success]);

  return (
    <div className="flex items-center justify-center">
      <motion.button
        type="submit"
        initial={{ opacity: 0, y: 40, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 1,
          type: "spring",
          stiffness: 120,
          damping: 14,
        }}
        whileHover={{
          scale: 1.08,
          rotateX: 1,
          rotateY: -1,
          boxShadow: "0px 0px 10px rgba(139,92,246,0.5)",
          color: "rgba(139,92,246, 0.9)",
          backgroundColor: "rgb(255, 255, 255)",
        }}
        whileTap={{ scale: 0.94 }}
        className="
          group
          relative
          overflow-hidden
          px-10
          py-5
          rounded-4xl
          bg-black
          border
          border-violet-400/40
          text-white
          font-bold
          tracking-[0.25em]
          uppercase
          perspective-[1200px]
          cosmic-button-content
        "
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* animated glow */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            absolute
            inset-[-120%]
            bg-conic-gradient
            from-violet-500
            via-fuchsia-500
            to-cyan-400
            opacity-30
            blur-3xl
          "
        />

        {/* particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.span
              key={i}
              animate={{
                y: [100, -100, 100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="absolute bottom-2 w-1 h-1 rounded-full bg-violet-300"
              style={{ left: `${10 + i * 7}%` }}
            />
          ))}
        </div>

        {/* content */}
        <div
          className="relative z-10 flex items-center gap-3"
          style={{ transform: "translateZ(40px)" }}
        >
          <div>{content}</div>

          <motion.div
            animate={{ y: [1, -4, 1], rotate: [-5, 5, -5] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <Rocket size={22} />
          </motion.div>
        </div>
      </motion.button>
    </div>
  );
}