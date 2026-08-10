import { Code, Palette, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import React, { useState } from "react";

// Sub-componente para os cards da direita manterem o estado individualmente
const SkillCard = ({ item, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const boxStyle = {
    borderColor: isHovered ? "#ef4444" : "rgba(255, 255, 255, 0.4)",
    boxShadow: isHovered
      ? "0 0 30px rgba(239,68,68,0.4), 0 0 60px rgba(239,68,68,0.1)"
      : "0 0 0px rgba(255,255,255,0)",
    transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
    backgroundColor: isHovered ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.03)",
    backdropFilter: "blur(12px)",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.15 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={boxStyle}
      // Mantemos o layout de linha (flex-row implícito)
      className="flex-1 flex items-center gap-6 p-8 rounded-[30px] border-[1px] group cursor-default"
    >
      <div className={`p-4 rounded-2xl transition-all duration-500 shrink-0 ${
        isHovered ? "bg-red-500 text-white" : "bg-red-500/10 text-red-500"
      }`}>
        {item.icon}
      </div>
      
      {/* Alteração aqui: Adicionado flex-1 e text-center */}
      <div className="flex-1 text-center">
        <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
        <p className="text-gray-400 text-sm md:text-base leading-snug">{item.desc}</p>
      </div>
    </motion.div>
  );
};

export const AboutSection = () => {
  const [isHoveredMain, setIsHoveredMain] = useState(false);

  // Estilo para o Box grande da esquerda
  const mainBoxStyle = {
    borderColor: isHoveredMain ? "#ef4444" : "rgba(255, 255, 255, 0.4)",
    boxShadow: isHoveredMain
      ? "0 0 30px rgba(239,68,68,0.4), 0 0 60px rgba(239,68,68,0.1)"
      : "0 0 0px rgba(255,255,255,0)",
    transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    backdropFilter: "blur(12px)",
  };

  return (
    <section id="sobre" className="py-32 px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black mb-20 text-center text-white tracking-tight"
        >
          Sobre <span className="text-red-500">Mim</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">           
          
          {/* Card Principal (Esquerda) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onMouseEnter={() => setIsHoveredMain(true)}
            onMouseLeave={() => setIsHoveredMain(false)}
            style={mainBoxStyle}
            className="flex flex-col justify-between p-10 md:p-14 rounded-[40px] border-[1px] relative group"
          >
            <div className="relative z-10 space-y-8">
              <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Desenvolvedor <br /> Web e Mobile
              </h3>

              <div className="space-y-6 text-lg md:text-xl text-gray-300 font-light leading-relaxed">
                <p>
                  Desenvolvendo há 3 anos com Ensino médio técnico na 
                  <span className="text-white font-medium"> Etec Rio Grande da Serra</span> em desenvolvimento de sistemas.
                </p>
                <p>
                  Focado em web e mobile, com <span className="text-red-500 font-medium">responsividade, acessibilidade e performance.</span>
                </p>
                <p>
                  Crio soluções para problemas complexos, aprendendo novas tecnologias para me manter atualizado.
                </p>
              </div>
            </div>


<div className="relative z-10 pt-10">
  {/* Mudamos de <button> para <a> para facilitar o download direto */}
  <a 
    href="/CV-GABRIEL_MIRANDA.pdf" // O nome do arquivo que você colocou na pasta public
    download="CV-GABRIEL_MIRANDA.pdf" // O nome que o arquivo terá ao ser baixado
    className="
      inline-block
      px-10 py-4 
      border-2 border-white/20 
      text-white font-bold 
      rounded-2xl 
      transition-all duration-300 
      hover:bg-red-600 
      hover:border-red-600 
      hover:scale-105 
      active:scale-95
      text-center
    "
  >
    Download CV
  </a>
</div>
          </motion.div>

          {/* Cards da Direita */}
          <div className="flex flex-col gap-6 justify-between">
            {[
              { icon: <Code size={24} />, title: "Web & Mobile Development", desc: "Criando aplicações web e mobile modernas." },
              { icon: <Palette size={24} />, title: "UI/UX Design", desc: "Interfaces intuitivas focadas no usuário." },
              { icon: <Briefcase size={24} />, title: "Gestão de Projetos", desc: "Organização e desenvolvimento do início ao fim." }
            ].map((item, index) => (
              <SkillCard key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};