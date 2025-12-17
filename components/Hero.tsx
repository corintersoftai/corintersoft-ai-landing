import React from 'react';
import { Brain } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-green/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Abstract Brain Graphic Simulation */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20 animate-pulse">
        <Brain size={400} strokeWidth={0.5} className="text-brand-green" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-brand-green/30 px-4 py-1.5 rounded-full mb-8">
          <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
          <span className="text-xs md:text-sm font-bold tracking-wider text-brand-green uppercase">
            NUEVOS CURSOS 2024
          </span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">
          CorinterSoft AI
        </h1>
        
        {/* Subtitle */}
        <div className="flex flex-col gap-2 text-lg md:text-2xl font-medium tracking-wide text-gray-300 mb-12">
          <span>DOMINA LA IA</span>
          <span className="text-brand-green font-bold">TRANSFORMA TU FUTURO</span>
        </div>

        {/* CTA Button */}
        <button 
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-brand-green text-brand-dark font-bold text-lg px-12 py-4 rounded-full shadow-neon hover:shadow-neon-strong transform hover:-translate-y-1 transition-all duration-300"
        >
          Empezar ahora
        </button>

      </div>
      
      {/* Grid overlay for texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
    </section>
  );
};

export default Hero;