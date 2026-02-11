import React from "react";
import { PROJECTS } from "../constants";
import { motion } from "motion/react";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const Projects = () => {
  return (
    <div id="projects" className="border-b border-neutral-900 pb-24">
      <h1 className="my-20 text-center text-4xl font-bold text-gray-900 dark:text-white">Featured Projects</h1>
      <p className="text-center text-gray-700 dark:text-neutral-400 mb-12">Showcasing my latest work and technical expertise</p>
      <div className="flex justify-center">
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-8 w-[90%] max-w-7xl">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            className="group relative bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 border border-neutral-700 rounded-lg overflow-hidden hover:border-purple-500 transition-all duration-300 h-full flex flex-col shadow-lg hover:shadow-xl hover:shadow-purple-500/20"
          >
            {/* Project Image */}
            {project.image && (
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-neutral-900"></div>
              </div>
            )}
            
            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-start justify-between mb-3">
                <h6 className="text-xl font-bold text-gray-900 dark:text-white dark:group-hover:text-purple-400 group-hover:text-purple-600 transition-colors">
                  {project.title}
                </h6>
                <span className="text-xs px-2 py-1 dark:bg-purple-900/30 dark:text-purple-300 bg-purple-300/50 text-purple-700 rounded-full">Live</span>
              </div>
              
              <p className="text-sm text-gray-800 dark:text-neutral-300 mb-4 flex-grow line-clamp-3">{project.description}</p>
              
              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.slice(0, 3).map((tech, idx) => (
                  <span key={idx} className="text-xs px-2 py-1 rounded dark:bg-neutral-700 dark:text-neutral-300 bg-purple-200/70 text-purple-700 dark:border-neutral-600 border border-purple-400">
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="text-xs px-2 py-1 rounded dark:bg-neutral-700 dark:text-neutral-300 bg-purple-200/70 text-purple-700 dark:border-neutral-600 border border-purple-400">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>
              
              {/* Links */}
              <div className="flex gap-3 pt-4 border-t border-neutral-700">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 flex-1 px-3 py-2 rounded bg-purple-600/20 text-purple-400 hover:bg-purple-600/40 transition-colors text-sm font-medium"
                >
                  <FiExternalLink size={16} />
                  Live Demo
                </a>
                <a
                  href={project.frontend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded bg-neutral-700/50 text-neutral-300 hover:bg-neutral-700 transition-colors text-sm font-medium"
                  title="Frontend Code"
                >
                  <FiGithub size={16} />
                </a>
                <a
                  href={project.backend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded bg-neutral-700/50 text-neutral-300 hover:bg-neutral-700 transition-colors text-sm font-medium"
                  title="Backend Code"
                >
                  <FiGithub size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default Projects;
