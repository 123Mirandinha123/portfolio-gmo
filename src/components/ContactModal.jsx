import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Mail, Phone } from "lucide-react";
import emailjs from "@emailjs/browser";

export const ContactModal = ({ isOpen, onClose }) => {

  const form = useRef();
  const [toast, setToast] = useState(false);

  const enviarEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_portfolio",
      "template_portfolio",
      form.current,
      "vtjaTrjJXntlrRfNR"
    )
    .then(() => {

      form.current.reset();

      onClose(); // fecha modal

      setToast(true);

      setTimeout(() => {
        setToast(false);
      }, 4000);

    })
    .catch((error) => {
      console.error(error);
      alert("Erro ao enviar mensagem");
    });
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-[#111] border border-white/10 p-8 rounded-[40px]"
            >

              <button 
                onClick={onClose}
                className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <h2 className="text-3xl font-black text-white mb-2">
                Vamos <span className="text-red-500">Conversar?</span>
              </h2>

              <p className="text-gray-400 mb-8 text-sm">
                Preencha os campos abaixo e responderei o mais rápido possível.
              </p>

              <form ref={form} onSubmit={enviarEmail} className="space-y-4">

                <input 
                  type="text"
                  name="name"
                  placeholder="Seu Nome"
                  required
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-red-500"
                />

                <input 
                  type="email"
                  name="email"
                  placeholder="Seu E-mail"
                  required
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-red-500"
                />

                <textarea 
                  name="message"
                  placeholder="Sua Mensagem"
                  rows="4"
                  required
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-red-500 resize-none"
                ></textarea>

                <button 
                  type="submit"
                  className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2"
                >
                  Enviar Mensagem <Send size={18} />
                </button>

              </form>

              <div className="mt-8 pt-6 border-t border-white/5 flex justify-between text-gray-500 text-xs">
                <span className="flex items-center gap-2">
                  <Mail size={14}/> kaiserogal@gmail.com
                </span>
                <span className="flex items-center gap-2">
                  <Phone size={14}/> (11) 99525-9313
                </span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed top-8 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-4 rounded-2xl shadow-[0_0_25px_rgba(239,68,68,0.5)] font-semibold z-[200]"
        >
          Sua mensagem foi enviada para caixa de email, aguarde para resposta
        </motion.div>
      )}
    </>
  );
};