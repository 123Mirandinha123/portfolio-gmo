import React, { useState } from "react";
import { ContactButton } from "../components/ContactButton";
import { motion } from "framer-motion";
import { ContactModal } from "../components/ContactModal";
import Perfil from "../assets/Perfil.png";

export const CardBox = () => {
  const [isHoveredCard, setIsHoveredCard] = useState(false);
  const [isHoveredImg, setIsHoveredImg] = useState(false);

  const [isContactOpen, setIsContactOpen] = useState(false);

  const boxStyle = {
    borderColor: isHoveredCard ? "#ef4444" : "white",
    boxShadow: isHoveredCard
      ? "0 0 30px rgba(239,68,68,0.4), 0 0 60px rgba(239,68,68,0.1)"
      : "0 0 0px rgba(255,255,255,0)",
    transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    backdropFilter: "blur(12px)",
  };

return (
  <div className="
    min-h-screen w-full 
    flex items-center justify-center 
    pt-32 pb-12 px-6 md:px-12
  ">
    
    <motion.div
      className="
        w-full max-w-7xl 
        p-12 md:p-24 
        border-[1px] border-white/40
        rounded-[40px]
        flex flex-col-reverse lg:flex-row 
        items-center justify-between
        gap-16
      "
        style={boxStyle}
        onMouseEnter={() => setIsHoveredCard(true)}
        onMouseLeave={() => setIsHoveredCard(false)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Conteúdo de Texto */}
<div className="flex-[1.5] text-center lg:text-left">
  <motion.h1
 
    className="text-5xl md:text-7xl lg:text-7xl font-black text-white tracking-tight whitespace-nowrap"
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
  >
    Gabriel <span className="text-red-500">Miranda</span>
  </motion.h1>

          <motion.p
            className="mt-8 text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed font-light"
          >
            Sou desenvolvedor focado em 
            <span className="text-red-500 font-medium">Front-End Júnior e Mobile</span>,
            com experiência usando Ionic. Entre em contato<br></br>
            para saber mais!
          </motion.p>

<div className="mt-12 flex justify-center lg:justify-start">
  <div className="scale-110 md:scale-125 origin-center lg:origin-left">
    <ContactButton text="Contato" onClick={() => setIsContactOpen(true)}/>
  </div>
</div>
        </div>

        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="relative group">
            <div className="absolute inset-0 bg-red-500/20 blur-[100px] rounded-full group-hover:bg-red-500/40 transition-all duration-700" />
            
            <img
              src={Perfil}
              alt="Gabriel Miranda"
              className={`
                w-64 h-64 md:w-[450px] md:h-[450px]
                rounded-full object-cover
                border-2 border-white/50
                relative z-10
                transition-all duration-500
                ${isHoveredImg ? "scale-105 border-red-500" : "scale-100"}
              `}
              onMouseEnter={() => setIsHoveredImg(true)}
              onMouseLeave={() => setIsHoveredImg(false)}
            />
          </div>
        </div>
      </motion.div>
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </div>
  );
};