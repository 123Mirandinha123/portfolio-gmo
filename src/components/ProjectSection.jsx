import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Play } from "lucide-react";

const projectsData = [
  {
    title: "App Educacional",
    category: "Mobile",
    tags: ["Ionic", "Api-Rest"],
    desc: "Aplicativo Educacional com Apirest.",
    video: "/videos/app_record.mp4",
  },
  {
    title: "Web Site Jogo",
    category: "Web",
    tags: ["Node.js", "Supabase"],
    desc: "Um site interativo contando sobre o jogo Dying Light.",
    video: "/videos/dying_light.mp4",

  },
  {
    title: "Gerador de pdf Web",
    category: "Web",
    tags: ["Html", " jsPDF"],
    desc: "Página de vendas para jsPDF.",
    video: "/videos/relatorio_vendas.mp4",
  },
  {
    title: "App de escalas",
    category: "Back-end",
    tags: ["Ionic", "Firebase"],
    desc: "Biblioteca de livros web.",
  },
  {
    title: "Portfolio Pessoal",
    category: "Tudo",
    tags: ["React", "Framer Motion"],
    desc: "Este site que você está navegando agora.",
    video: "/videos/portfolio_video.mp4",
  },
];

// As 5 abas que você pediu
const categories = [
  { id: "Tudo", label: "Tudo" },
  { id: "Web", label: "Web" },
  { id: "Mobile", label: "Mobile" },
  { id: "Back-end", label: "Back-end" },
];

export const ProjectSection = () => {
  const [activeTab, setActiveTab] = useState("Tudo");

  const filteredProjects = activeTab === "Tudo" 
    ? projectsData 
    : projectsData.filter(p => p.category === activeTab);

  return (
    <section id="projetos" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-7xl">
        
        {/* Título */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black mb-12 text-center text-white"
        >
          Meus <span className="text-red-500">Projetos</span>
        </motion.h2>

        {/* Abas de Filtro (Igual às Skills) */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-500 border-2 backdrop-blur-md bg-white/5 ${
                activeTab === cat.id 
                ? "border-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]" 
                : "border-white/10 text-gray-400 hover:border-red-500/40 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid de Projetos */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] overflow-hidden hover:border-red-500/50 hover:shadow-[0_0_40px_rgba(239,68,68,0.2)] transition-all duration-500"
              >
{/* Vídeo em Loop ou Placeholder */}
<div className="aspect-video bg-black/40 relative overflow-hidden flex items-center justify-center border-b border-white/10">
  {project.video ? (
    <video
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    >
      <source src={project.video} type="video/mp4" />
    </video>
  ) : (
    <Play className="text-red-500/20 group-hover:scale-125 transition-transform duration-500" size={48} />
  )}
  
  {/* Overlay Gradiente */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80 pointer-events-none" />
  
  {/* Etiqueta de Categoria */}
  <span className="absolute top-4 left-4 px-4 py-1 bg-red-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full z-10">
    {project.category}
  </span>
</div>

                {/* Conteúdo do Card */}
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-red-500 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-3">
                      <Github size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
                      <ExternalLink size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    {project.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[11px] font-mono text-red-400 bg-red-500/10 px-3 py-1 rounded-md border border-red-500/20">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};