// src/pages/Projects.jsx
import React, { useState } from 'react';
import { projects } from '../data/projects'; 
import ProjectCard from '../components/ProjectCard';
import { motion, AnimatePresence } from 'framer-motion';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const categories = ['All', ...new Set(projects.map(p => p.category))];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* Heading - Reduced size for mobile */}
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-2xl md:text-4xl font-bold text-white mb-2">My Projects</h2>
      </div>

      {/* Filter Buttons */}
      <div className="mb-10 md:mb-16 flex justify-start md:justify-center px-4 md:px-0">
        
        {/* Dropdown for Mobile - with custom arrow */}
        <div className="md:hidden relative w-full max-w-[180px]">
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-gray-900 border border-gray-700 text-white text-sm rounded-lg block w-full p-2.5 pr-10 outline-none focus:border-blue-500 appearance-none cursor-pointer"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Custom dropdown arrow */}
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
            <i className="fas fa-chevron-down text-sm"></i>
          </div>
        </div>

        {/* Buttons for Desktop - Centered */}
        <div className="hidden md:flex gap-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full border text-sm font-medium transition-all ${
                filter === cat 
                  ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/20' 
                  : 'border-gray-700 text-gray-400 hover:border-blue-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div 
        layout 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
      >
        <AnimatePresence mode='popLayout'>
          {filteredProjects.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={item} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
};

export default Projects;