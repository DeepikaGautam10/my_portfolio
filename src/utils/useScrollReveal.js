import { useEffect } from 'react';

export const useScrollReveal = () => {
  useEffect(() => {
    // Function to check if element is in viewport
    const revealOnScroll = () => {
      const elements = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .fade-scale');
      
      elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
          element.classList.add('active');
        }
      });
    };

    // Run on mount
    revealOnScroll();
    
    // Run on scroll
    window.addEventListener('scroll', revealOnScroll);
    
    return () => window.removeEventListener('scroll', revealOnScroll);
  }, []);
};