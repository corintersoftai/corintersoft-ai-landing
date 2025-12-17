import React from 'react';
import { Bot, MessageCircle, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020b05] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <Bot className="w-8 h-8 text-brand-green" />
          <span className="text-2xl font-bold text-white">
            CorinterSoft AI
          </span>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 mb-12">
          <a 
            href="https://wa.me/573157166552" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-[#15201b] flex items-center justify-center border border-white/10 group hover:border-brand-green hover:bg-brand-green/10 transition-all duration-300"
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-6 h-6 text-gray-400 group-hover:text-brand-green transition-colors" />
          </a>
          <a 
            href="#" 
            className="w-12 h-12 rounded-full bg-[#15201b] flex items-center justify-center border border-white/10 group hover:border-brand-green hover:bg-brand-green/10 transition-all duration-300"
            aria-label="Instagram"
          >
            <Instagram className="w-6 h-6 text-gray-400 group-hover:text-brand-green transition-colors" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <div className="h-px w-full max-w-xs mx-auto bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8"></div>
          <p className="text-gray-500 text-sm">
            © 2024 CorinterSoft AI.
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Todos los derechos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;