import React, { useState } from 'react';
import { experienceData } from '../data/experienceData';

const Experience = () => {
  const [activeCompany, setActiveCompany] = useState(0);

  return (
    <section id="experience" className="py-16 sm:py-24 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">Experience</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-0 max-w-5xl mx-auto fade-up">
          {/* Company Sidebar */}
          <div className="w-full md:w-56 flex-shrink-0 md:pr-12 pb-4 md:pb-0 border-b md:border-b-0 md:border-r border-amber-200">
            <div className="space-y-0">
              {experienceData.map((exp, index) => (
                <button
                  key={exp.company}
                  onClick={() => setActiveCompany(index)}
                  className={`w-full text-left px-0 py-4 transition-all duration-200 border-l-4 pl-6 hover:translate-x-1 ${
                    activeCompany === index
                      ? 'border-amber-600 text-amber-700 bg-amber-50/50'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-stone-50/50'
                  }`}
                >
                  <div className="font-medium text-sm tracking-wide uppercase">
                    {exp.company}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Experience Details */}
          <div className="flex-1 md:pl-12">
            <div className="min-h-[260px] md:min-h-[400px]" key={activeCompany}>
              <div className="mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                  {experienceData[activeCompany].role}{' '}
                  <span className="text-amber-600">
                    @ {experienceData[activeCompany].company}
                  </span>
                </h3>
                <p className="text-gray-600 font-medium text-base tracking-wide">
                  {experienceData[activeCompany].period}
                </p>
              </div>

              <ul className="space-y-6">
                {experienceData[activeCompany].points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 text-gray-700 leading-relaxed experience-point-slide"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <span className="text-amber-600 text-xl flex-shrink-0 mt-1">▹</span>
                    <span className="text-base">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;