import React from "react";
import { skillsData } from "../data/skillsData";

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-white/40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-5xl font-bold text-gray-800 mb-6 fade-up">My Skills</h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((skill, index) => (
            <div
              key={skill.name}
              className={`hover-lift bg-white rounded-3xl p-8 shadow-lg border border-gray-100 cursor-pointer fade-up delay-${(index % 6) + 1}`}
            >
              <h4 className="text-xl font-semibold text-amber-600 mb-3">
                {skill.name}
              </h4>

              <ul className="text-gray-600 text-sm space-y-2">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-amber-600">▹</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;