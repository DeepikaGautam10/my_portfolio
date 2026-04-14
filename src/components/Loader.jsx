import React from 'react';
import { Coffee, Code, Book, Music, Heart, Leaf } from 'lucide-react';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="floating-icons">
        <Coffee 
          size={80} 
          className="floating-icon text-amber-800" 
          style={{ top: '10%', left: '15%', animationDelay: '0s' }} 
        />
        <Code 
          size={70} 
          className="floating-icon text-amber-700" 
          style={{ top: '60%', right: '10%', animationDelay: '3s' }} 
        />
        <Book 
          size={75} 
          className="floating-icon text-orange-600" 
          style={{ top: '35%', right: '25%', animationDelay: '6s' }} 
        />
        <Music 
          size={65} 
          className="floating-icon text-orange-700" 
          style={{ top: '70%', left: '25%', animationDelay: '9s' }} 
        />
        <Heart 
          size={60} 
          className="floating-icon text-rose-600" 
          style={{ top: '15%', right: '35%', animationDelay: '12s' }} 
        />
        <Leaf 
          size={85} 
          className="floating-icon text-green-700" 
          style={{ top: '45%', left: '8%', animationDelay: '15s' }} 
        />
      </div>
      
      <div className="loader-content">
        <h1 className="loader-title">Hey, there!</h1>
        <p className="loader-subtitle">Welcome to my portfolio</p>
      </div>
    </div>
  );
};

export default Loader;
