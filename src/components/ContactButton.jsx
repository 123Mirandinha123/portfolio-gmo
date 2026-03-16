import React from "react";

export const ContactButton = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        mt-10 
        ml-[-10px]
        min-w-[200px]
        px-8 py-4 
        text-[18px] 
        font-bold 
        text-white 
        bg-transparent 
        border-2 border-white/20
        rounded-full 
        transition-all duration-300 ease-in-out
        hover:bg-red-700
        transition-all duration-300 ease-in-out
        hover:scale-110
        active:scale-95
      "
    >
      {text}
    </button>
  );
};