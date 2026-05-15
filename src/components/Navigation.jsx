import React from 'react';

const Navigation = ({ activeSection, scrollToSection, isScrolled }) => {
  const navItems = [
    { id: 'home', label: 'Home' }, 
    { id: 'about', label: 'About' }, 
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-white/60 backdrop-blur-sm'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3">
        {/* overflow-x-auto keeps the pill centered when it fits and scrollable when it doesn't */}
        <div className="flex justify-center overflow-x-auto hide-scrollbar">
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-full p-1 flex gap-0.5 sm:gap-1 relative w-max">
            {navItems.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`nav-item-hover relative px-3 sm:px-5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 rounded-full z-10 ${
                  activeSection === id
                    ? 'text-amber-900'
                    : 'text-white'}
                  `}>
               {/* Sliding active background */}
                {activeSection === id && (
                  <span className="absolute inset-0 bg-white rounded-full shadow-sm -z-10 transition-all duration-300" />)}
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;