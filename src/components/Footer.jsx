import React from "react";
import { motion } from "framer-motion";
import { Instagram, Mail, Github, Linkedin } from "lucide-react";

export const Footer = () => {
  const socialLinks = [
    { icon: <Instagram size={24} />, href: "https://instagram.com/gmo.cl/", label: "Instagram" },
    { icon: <Linkedin size={24} />, href: "https://linkedin.com/in/gabriel-miranda-oliveira/", label: "LinkedIn" },
    { icon: <Github size={24} />, href: "https://github.com/123Mirandinha123", label: "GitHub" },
    { icon: <Mail size={24} />, href: "mailto:kaiserogal@gmail.com", label: "Email" },
  ];

  return (
    <footer className="py-12 px-6 relative border-t border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="container mx-auto max-w-7xl">
        {/* Layout Original: Nome na esquerda e conteúdo centralizado */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Logo/Nome (Mantido na esquerda) */}
       

          {/* Ícones Sociais (Centralizados no espaço restante) */}
          <div className="flex flex-1 justify-center gap-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                whileHover={{ y: -5 }}
                // Efeito: Fundo fica todo vermelho no hover + Glow + Click
                className="
                  p-4 
                  bg-white/5 
                  border border-white/10 
                  rounded-2xl 
                  text-gray-400 
                  hover:text-white 
                  hover:bg-red-600 
                  hover:border-red-600
                  hover:shadow-[0_0_25px_rgba(220,38,38,0.8)]
                  active:scale-90
                  transition-all duration-300
                "
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>

          {/* Espaçador invisível para manter o equilíbrio do 'justify-between' no desktop */}
          <div className="hidden md:block w-[120px]"></div>
        </div>

        {/* Linha Inferior */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>Desenvolvido por <span className="text-white font-medium">Gabriel Miranda de Oliveira.</span></p>
        </div>
      </div>
    </footer>
  );
};
