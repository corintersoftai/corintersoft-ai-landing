import React, { useState, useEffect } from 'react';
import { Bot } from 'lucide-react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#020b05]/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-1.5 rounded-lg bg-green-900/30 group-hover:bg-green-900/50 transition-colors">
            <Bot className="w-6 h-6 text-brand-green" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-brand-green transition-colors">
            CorinterSoft AI
          </span>
        </div>
        
        <a href="#contact" className="text-brand-green font-semibold hover:text-white transition-colors">
          Contactar
        </a>
      </div>
    </header>
  );
};

export default Header;