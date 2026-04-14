import React, { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Footer from './components/Footer';
import { useScrollDetection } from './utils/useScrollDetection';
import { useScrollReveal } from './utils/useScrollReveal';
import { scrollToSection } from './utils/scrollToSection';
import './styles/App.css';

function App() {
  const [showLoader, setShowLoader] = useState(true);
  const { isScrolled, activeSection } = useScrollDetection();

  useScrollReveal(); 

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (showLoader) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50 to-orange-50">
      <Navigation 
        activeSection={activeSection} 
        scrollToSection={scrollToSection} 
        isScrolled={isScrolled} 
      />
      <Hero />
      <About />
      <Skills/>
      <Experience />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;