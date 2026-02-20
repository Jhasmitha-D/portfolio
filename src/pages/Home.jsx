import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <header className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* 1. Profile Photo - Now responsive (smaller on mobile) */}
        <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-blue-500 overflow-hidden mb-8 mx-auto shadow-2xl">
          <img 
            src="/your-photo.jpg" 
            alt="Jhasmitha D" 
            className="w-full h-full object-cover" 
          />
        </div>

        {/* Name - Fluid sizing */}
        <h1 className="text-4xl sm:text-7xl lg:text-8xl font-extrabold mb-2 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight whitespace-nowrap pb-3">
          Jhasmitha D
        </h1>
        
        {/* Tech Specialties */}
        <div className="w-full max-w-full px-4 overflow-hidden">
          <p className="text-blue-400 font-mono mb-6 uppercase tracking-widest whitespace-nowrap text-center
              text-[min(2.5vw,16px)] sm:text-lg pb-2">
              Machine Learning | Data Analysis | DevOps | Full Stack
          </p>
        </div>

        {/* 2. Responsive CV Download Button */}
        
        <div className="flex justify-center gap-4">
          <a 
            href="/Jhasmitha_D_CV.pdf" 
            download="Jhasmitha_D_CV.pdf"
            className="
              bg-white text-black 
              /* Mobile sizes: smaller padding and text */
              px-6 py-2.5 text-sm 
              /* Desktop sizes: original larger values */
              sm:px-8 sm:py-3 sm:text-base 
              rounded-full font-bold 
              hover:bg-blue-500 hover:text-white transition-all transform hover:scale-105 
              flex items-center gap-2 shadow-lg
            "
          >
            <i className="fa-solid fa-file-arrow-down text-base sm:text-lg"></i> 
            <span>Download CV</span>
          </a>
        </div>
      </motion.div>
    </header>
  );
};

export default Home;