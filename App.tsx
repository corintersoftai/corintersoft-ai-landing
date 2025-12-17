import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-brand-dark min-h-screen text-white font-sans selection:bg-brand-green selection:text-brand-dark">
      <Header />
      <main>
        <Hero />
        <Features />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;