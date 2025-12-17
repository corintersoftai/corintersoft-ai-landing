import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "¿Es necesario saber programar?",
      answer: "No, nuestros cursos están diseñados para ser accesibles a profesionales de todos los sectores, comenzando desde conceptos básicos hasta herramientas avanzadas sin necesidad de código complejo."
    },
    {
      question: "¿Cuánto dura el curso?",
      answer: "La duración varía según el módulo, pero nuestro curso principal intensivo tiene una duración de 4 semanas con clases en vivo y material asincrónico."
    },
    {
      question: "¿Entregan certificado?",
      answer: "Sí, al finalizar y aprobar el proyecto final, recibirás un certificado digital verificado por CorinterSoft AI que podrás agregar a tu perfil de LinkedIn."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-brand-dark">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Preguntas frecuentes
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-2xl transition-all duration-300 overflow-hidden ${openIndex === index ? 'border-brand-green bg-brand-card' : 'border-white/10 bg-transparent hover:border-white/20'}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
              >
                <span className="text-lg font-semibold text-white">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-brand-green" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;