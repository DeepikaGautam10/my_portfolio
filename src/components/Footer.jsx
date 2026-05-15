import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white py-10 sm:py-12 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-gray-400 text-lg">
          © {currentYear} Deepika's Portfolio.
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Designed & Developed by Deepika
        </p>
      </div>
    </footer>
  );
};

export default Footer;
