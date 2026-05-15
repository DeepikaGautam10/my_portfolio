import React from "react";

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-24 px-6 bg-white/40">
      <div className="text-center mb-12 sm:mb-16 scroll-reveal">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6 fade-up">About Me</h2>
      </div>
      <div className="max-w-6xl mx-auto px-2 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        <div className="profile-image-container flex justify-center lg:justify-start fade-left">
          <img
            src="/image0.jpeg"
            alt="Profile"
            className="profile-image-square"
          />
        </div>
        <div className="max-w-6xl mx-auto fade-right">
          <p className="max-w-3xl px-4 mx-auto text-base sm:text-lg text-[#555] leading-relaxed">
            I am currently pursuing a Bachelor of Science in Computer Science and Information Technology (BSc CSIT) at St. Xavier's College, Nepal.
            I am a web developer with a growing interest in AI, passionate about building clean, thoughtful, and user-friendly digital experiences. 
            I enjoy working with modern web technologies and continuously explore how AI can enhance applications, treating every project as an opportunity to learn,
            improve and create something meaningful.
          </p><br />
          <p className="max-w-3xl px-4 mx-auto text-base sm:text-lg text-[#555] leading-relaxed">
            Beyond technology, I enjoy singing, sketching, and playing chess.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;