import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Ipr Ribeirão Pires",
    role: "Midía",
    period: "Jun 2021 - Presente",
    location: "Ribeirão Pires, SP",
    description: "Criação de vídeos criativos, edição e fotografia.",
  },
  {
    company: "Etec Rio Grande da Serra",
    role: "Desenvolvimento de Sistemas",
    period: "Jan 2023 - Dez 2025",
    location: "Rio Grande da Serra, SP",
    description: "Criação web, mobile e aprendizado com backend.",
  },
  {
    company: "Unisepe Educacional",
    role: "Análise e Desenvolvimento de Sistemas",
    period: "Fev 2026 - 2028",
    location: "EAD",
    description: "Criação web, mobile e aprendizado com backend.",
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experiencia" className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-4xl">
        
        {/* Título */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black mb-20 text-center text-white"
        >
          Minha <span className="text-red-500">Jornada</span>
        </motion.h2>

        <div className="relative">
          {/* Linha Central (A trilha neon) */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-red-500 via-red-500/20 to-transparent shadow-[0_0_15px_rgba(239,68,68,0.5)]" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center justify-between w-full ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Espaçador para Desktop */}
                <div className="hidden md:block w-5/12" />

                {/* Marcador Central (O ponto brilhante) */}
                <div className="absolute left-[-9px] md:left-1/2 md:-translate-x-1/2 z-20">
                  <div className="w-5 h-5 bg-black border-2 border-red-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
                </div>

                {/* Card de Conteúdo */}
                <div className="w-full md:w-5/12 ml-8 md:ml-0">
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[30px] hover:border-red-500/50 hover:shadow-[0_0_30px_rgba(239,68,68,0.2)] transition-all duration-500 group">
                    <div className="flex items-center gap-2 text-red-500 mb-2 font-mono text-sm">
                      <Calendar size={14} />
                      {exp.period}
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-red-500 transition-colors">
                      {exp.role}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-gray-300 font-medium mb-4">
                      <Briefcase size={16} className="text-red-500/70" />
                      {exp.company}
                    </div>

                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <div className="flex items-center gap-2 text-gray-500 text-xs italic">
                      <MapPin size={14} />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};