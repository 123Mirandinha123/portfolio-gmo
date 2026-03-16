import React, { useState } from "react";

export const Navbar = () => {
  const [isHovered, setIsHovered] = useState(false);

  const handleScroll = (id) => {
    const sectionId = id.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const element = document.getElementById(sectionId);
    
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: `translateX(-50%) scale(${isHovered ? 1.02 : 1})`,
        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
        border: "2px solid",
        borderColor: isHovered ? "#ef4444" : "white",
        boxShadow: isHovered
          ? "0 0 20px rgba(239, 68, 68, 0.6), 0 0 40px rgba(239, 68, 68, 0.2)"
          : "0 0 0px rgba(255, 255, 255, 0)",
        backgroundColor: "transparent",
        backdropFilter: "blur(10px)",
      }}
      className="fixed top-6 left-1/2 z-[100] w-[95%] max-w-5xl rounded-full p-4 flex justify-evenly items-center cursor-default"
    >
      <ul className="flex flex-wrap justify-evenly items-center text-white font-bold w-full text-sm sm:text-base md:text-lg gap-2 sm:gap-4">
        {["Início", "Sobre", "Skills", "Experiência", "Projetos"].map((item) => (
          <li
            key={item}
            onClick={() => handleScroll(item)}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#ef4444";
              e.currentTarget.style.textShadow = "0 0 8px #ef4444, 0 0 16px #ef4444";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "white";
              e.currentTarget.style.textShadow = "none";
            }}
            className="transition-all duration-200 px-2 cursor-pointer"
          >
            {item}
          </li>
        ))}
      </ul>
    </nav>
  );
};