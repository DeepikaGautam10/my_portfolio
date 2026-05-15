import React from "react";
import { Github } from "lucide-react";
import { projectsData } from "../data/projectsData";

const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-24 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">My Projects</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projectsData.map((project, index) => (
            <div
              key={project.title}
              className="project-card-clean group bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 fade-up flex flex-col"
              style={{ animationDelay: `${(index % 6) * 0.1}s` }}
            >
              <div className="relative h-52 sm:h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="heading-font text-xl sm:text-2xl font-semibold text-gray-800 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 pt-2">
                  {/* <button 
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200 transition-all hover:scale-105"
                    aria-label="View live project"
                  >
                    <ExternalLink size={16} />
                    <span className="text-sm font-medium">Live</span>
                  </button> */}
                  <button
                    onClick={() => window.open(project.githubUrl, "_blank")}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all hover:scale-105"
                    aria-label="View GitHub repository"
                  >
                    <Github size={16} />
                    <span className="text-sm font-medium">Code</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
