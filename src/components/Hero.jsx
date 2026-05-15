import React from 'react';
import { Coffee, Code, Leaf, Music, Heart, Book, Linkedin, Github } from 'lucide-react';

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', color: 'hover:text-amber-600', url: 'https://www.linkedin.com/in/deepikagautam10' },
  { icon: Github, label: 'GitHub', color: 'hover:text-amber-600', url: 'https://github.com/DeepikaGautam10' }
];

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-20">
      {/* Decorative floating elements */}
      <div className="decorative-element gentle-float" style={{ top: '12%', left: '8%', animationDelay: '0s' }}>
        <Coffee size={40} className="text-amber-600" />
      </div>
      <div className="decorative-element gentle-float" style={{ top: '75%', right: '10%', animationDelay: '2s' }}>
        <Code size={35} className="text-orange-600" />
      </div>
      <div className="decorative-element gentle-float" style={{ top: '50%', right: '19%', animationDelay: '4s' }}>
        <Leaf size={38} className="text-green-700" />
      </div>
      <div className="decorative-element gentle-float" style={{ top: '75%', left: '12%', animationDelay: '6s' }}>
        <Music size={32} className="text-rose-600" />
      </div>
      <div className="decorative-element gentle-float" style={{ top: '20%', right: '40%', animationDelay: '8s' }}>
        <Heart size={38} className="text-green-700" />
      </div>
      <div className="decorative-element gentle-float" style={{ top: '35%', left: '16%', animationDelay: '10s' }}>
        <Book size={32} className="text-rose-600" />
      </div>
      <div className="decorative-element gentle-float" style={{ top: '15%', right: '10%', animationDelay: '10s' }}>
        <Book size={32} className="text-rose-600" />
      </div>

      <div className="max-w-3xl mx-auto px-6 sm:px-8 w-full">
        <div className="space-y-7 sm:space-y-8">
          {/* Title - same animation as fade-up but auto-plays */}
          <div className="fade-up active" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 w-min">
              <span className="typing-text pb-3">Hi, I'm <span className='text-amber-600'>Deepika.</span></span>
            </h1>
          </div>

          {/* Text paragraphs */}
          <div className="space-y-5 text-gray-600 leading-relaxed text-base sm:text-lg fade-up active" style={{ animationDelay: '0.5s' }}>
            <p>
              I'm a passionate developer who loves crafting clean, user-friendly digital 
              experiences.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new design trends, reading 
              about emerging technologies, or enjoying a quiet moment with good music 
              and great coffee.
            </p>
          </div>
          
          {/* Button */}
          <div className="flex gap-6 pt-4 fade-up active" style={{ animationDelay: '0.8s' }}>
            <button className="px-7 sm:px-8 py-3.5 sm:py-4 border-2 border-amber-600 text-amber-600 font-semibold rounded-2xl hover:bg-amber-50 transition-all duration-300 hover:scale-105">
              Download CV
            </button>
          </div>

          {/* Social icons */}
          <div className="flex gap-6 sm:gap-8 pt-3 pl-1 sm:pl-3 fade-up active" style={{ animationDelay: '0.8s' }}>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-4xl transition-all duration-300 ${social.color} hover:scale-125 opacity-70 hover:opacity-100`}
                aria-label={social.label}
              >
                <social.icon size={28} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;