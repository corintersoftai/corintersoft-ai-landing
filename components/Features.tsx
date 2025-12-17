import React from 'react';
import { Clock, TrendingUp, Lightbulb } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8 text-white" />,
      title: "Automatización",
      description: "Multiplica tu productividad ahorrando horas en tareas repetitivas mediante agentes de IA."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-white" />,
      title: "Crecimiento Profesional",
      description: "Adquiere las habilidades más demandadas y mejor pagadas del mercado laboral actual."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-white" />,
      title: "Innovación",
      description: "Desbloquea tu creatividad y crea soluciones disruptivas que antes parecían imposibles."
    }
  ];

  return (
    <section className="py-20 bg-brand-dark relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Motivos para <span className="text-brand-green">capacitarse</span>
          </h2>
          <p className="text-gray-400 text-lg">
            El futuro pertenece a quienes saben usar la IA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-brand-card border border-white/5 p-8 rounded-2xl hover:border-brand-green/30 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-brand-green/20 flex items-center justify-center mb-6 group-hover:bg-brand-green group-hover:scale-110 transition-all duration-300">
                {/* Clone element to change color on hover logic handling */}
                 {React.cloneElement(feature.icon as React.ReactElement, { className: "w-6 h-6 text-brand-green group-hover:text-brand-dark transition-colors" })}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;