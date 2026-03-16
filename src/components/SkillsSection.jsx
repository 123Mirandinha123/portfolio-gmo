import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
// Importando alguns ícones base. Para os que não existem no Lucide, usaremos componentes simples.
import { 
  Code2, 
  Layout, 
  Database, 
  Figma, 
  Github, 
  Cpu, 
  Terminal,
  Zap
} from "lucide-react";

const skillsData = [
  // Front-end
  { name: "React", category: "front-end", level: "70%", icon: <Cpu size={20} /> },
  { name: "Tailwind CSS", category: "front-end", level: "60%", icon: <Layout size={20} /> },
  { name: "TypeScript", category: "front-end", level: "80%", icon: <Code2 size={20} /> },
  { name: "Javascript", category: "front-end", level: "80%", icon: <Code2 size={20} /> },
  { name: "Ionic", category: "front-end", level: "90%", icon: <Cpu size={20} /> },
  { name: "Html/Css", category: "front-end", level: "85%", icon: <Code2 size={20} /> },
  // Back-end
  { name: "Node.js", category: "back-end", level: "55%", icon: <Terminal size={20} /> },
  { name: "MySQL", category: "back-end", level: "70%", icon: <Database size={20} /> },
  { name: "Api-Rest", category: "back-end", level: "65%", icon: <Zap size={20} /> },
  { name: "Supabase", category: "back-end", level: "65%", icon: <Database size={20} /> },
  // Tools
  { name: "GitHub", category: "tools", level: "50%", icon: <Github size={20} /> },
  { name: "Vscode", category: "tools", level: "90%", icon: <Code2 size={20} /> },
  { name: "Figma", category: "tools", level: "55%", icon: <Figma size={20} /> },
  { name: "Postman", category: "tools", level: "70%", icon: <Terminal size={20} /> }
];

const categories = [
  { id: "tudo", label: "Tudo" },
  { id: "front-end", label: "Front-end" },
  { id: "back-end", label: "Back-end" },
  { id: "tools", label: "Tools" },
];

export const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState("tudo");

  const filteredSkills = activeTab === "tudo" 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black mb-12 text-center text-white"
        >
          Minhas <span className="text-red-500">Skills</span>
        </motion.h2>

   {/* Abas (Filtros) */}
<div className="flex flex-wrap justify-center gap-4 mb-16">
  {categories.map((cat) => {
    const isActive = activeTab === cat.id;
    return (
      <button
        key={cat.id}
        onClick={() => setActiveTab(cat.id)}
        className={`
          px-8 py-3 rounded-full font-medium transition-all duration-500 border-2 relative
          backdrop-blur-md bg-white/5 
          ${isActive 
            ? "border-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]" 
            : "border-white/10 text-gray-400 hover:border-red-500/40 hover:text-white hover:shadow-[0_0_15px_rgba(239,68,68,0.2)]"
          }
        `}
      >
        <span className="relative z-10">{cat.label}</span>
      </button>
    );
  })}
</div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
<motion.div
  key={skill.name}
  layout
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  exit={{ opacity: 0, scale: 0.9 }}
  transition={{ duration: 0.3 }}
  className="
    bg-white/5 
    backdrop-blur-md 
    border border-white/10 
    p-6 
    rounded-3xl 
    transition-all duration-500 
    group 
    cursor-default
    hover:border-red-500/50 
    hover:bg-white/10
    hover:shadow-[0_0_30px_rgba(239,68,68,0.3),0_0_60px_rgba(239,68,68,0.1)]
  "
>
  <div className="flex justify-between items-center mb-4">
    {/* Container do Ícone + Nome */}
    <div className="flex items-center gap-3">
      <div className="
        text-red-500 
        bg-red-500/10 
        p-2 
        rounded-lg 
        transition-all duration-300
        group-hover:bg-red-500 
        group-hover:text-white 
        group-hover:shadow-[0_0_15px_rgba(239,68,68,0.5)]
      ">
        {skill.icon}
      </div>
      <span className="text-white font-bold text-lg">{skill.name}</span>
    </div>
    <span className="text-red-500 font-mono text-sm">{skill.level}</span>
  </div>
  
  {/* Barra de Progresso */}
  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: skill.level }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="h-full bg-gradient-to-r from-red-600 to-red-400 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
    />
  </div>
</motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};