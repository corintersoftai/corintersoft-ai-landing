import React from 'react';
import { Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-brand-dark relative">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Mail className="w-12 h-12 text-brand-green animate-bounce" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Contáctanos
          </h2>
          <p className="text-gray-400 text-lg">
            ¿Listo para transformar tu futuro? Déjanos tus datos.
          </p>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-gray-300 ml-1">Nombre</label>
            <input 
              type="text" 
              id="name"
              placeholder="Tu nombre completo"
              className="w-full bg-[#15201b] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-gray-300 ml-1">Email</label>
            <input 
              type="email" 
              id="email"
              placeholder="ejemplo@correo.com"
              className="w-full bg-[#15201b] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="whatsapp" className="text-sm font-medium text-gray-300 ml-1">WhatsApp</label>
            <input 
              type="tel" 
              id="whatsapp"
              placeholder="+54 9 11 ..."
              className="w-full bg-[#15201b] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-gray-300 ml-1">Mensaje</label>
            <textarea 
              id="message"
              rows={4}
              placeholder="Quisiera más información sobre..."
              className="w-full bg-[#15201b] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all resize-none"
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="w-full bg-brand-green text-brand-dark font-bold text-lg py-4 rounded-full hover:bg-[#25e66d] shadow-neon hover:shadow-neon-strong transform active:scale-95 transition-all duration-200 mt-4"
          >
            Enviar Mensaje
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;