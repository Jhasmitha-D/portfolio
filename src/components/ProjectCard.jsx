// src/components/ProjectCard.jsx
import React from 'react';

const ProjectCard = ({ project }) => {
  // Separate the first tag (Main Tech Stack) from the rest of the skills
  const [mainTech, ...otherSkills] = project.tags;

  return (
    <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 pt-16 transition-all hover:scale-[1.02] hover:shadow-2xl hover:border-blue-500/50 group flex flex-col h-full">
      
      {/* 1. Category Tag - Pinned to Top Right */}
      <span className="absolute top-4 right-4 bg-blue-500/20 text-blue-300 text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-blue-500/30 font-bold">
        {project.category}
      </span>

      {/* 3. Project Title - Starts on a new line, aligned left */}
      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors mb-3">
        {project.title}
      </h3>
      
      {/* 4. Description */}
      <p className="text-gray-400 text-sm mb-6 leading-relaxed">
        {project.description}
      </p>

      {/* 5. Remaining Skills - Positioned at the bottom */}
      <div className="mt-auto">
        <div className="flex flex-wrap gap-2 mb-6">
          {otherSkills.map((tag) => (
            <span 
              key={tag} 
              className="text-[10px] uppercase tracking-wider text-gray-500 bg-gray-900/50 border border-gray-800 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 6. Repository Link with Font Awesome */}
        <a 
          href={project.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-2 transition-all"
        >
          <span>View Source</span>
          <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;