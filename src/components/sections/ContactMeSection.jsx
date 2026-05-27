
import { motion } from "framer-motion";


import ContactForm from "../ContactForm"
export default function ContactMeSection() {
   
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden ">
      

     

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 80, scale: 0.8 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 1.1,
          type: "spring",
          stiffness: 70,
          damping: 16,
        }}
        
        className="
          relative
          w-full
          max-w-[430px]
          rounded-3xl
          border
          border-violet-400/40
          
        "
      >
        <ContactForm />
        
      </motion.div>
    </section>
  );
}