import React from 'react';

const Contact = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 text-center">
      {/* Reduced heading size for mobile */}
      <h2 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8 text-white">Get In Touch</h2>
      
      {/* Adjusted paragraph sizing and margin for mobile */}
      <p className="text-gray-400 mb-10 md:mb-12 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
        I am currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
      </p>
      
      {/* flex-col: stacks on mobile (4 different lines)
          md:flex-row: stays on one line for tablets/laptops 
      */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-y-8 md:gap-x-12">
        
        {/* Phone */}
        <div className="flex flex-col items-center gap-2 md:gap-3 group w-full md:w-auto">
          <i className="fa-solid fa-phone text-2xl md:text-3xl text-blue-500 group-hover:scale-110 transition-all"></i>
          <span className="text-gray-300 font-medium text-xs md:text-sm">+91 9444819140</span>
        </div>

        {/* Email */}
        <div className="flex flex-col items-center gap-2 md:gap-3 group w-full md:w-auto">
          <i className="fa-solid fa-envelope text-2xl md:text-3xl text-blue-500 group-hover:scale-110 transition-all"></i>
          <a href="mailto:jhasmitha29@gmail.com" className="text-gray-300 hover:text-blue-400 transition-colors font-medium text-xs md:text-sm">
            jhasmitha29@gmail.com
          </a>
        </div>

        {/* LinkedIn */}
        <div className="flex flex-col items-center gap-2 md:gap-3 group w-full md:w-auto">
          <i className="fa-brands fa-linkedin text-2xl md:text-3xl text-blue-500 group-hover:scale-110 transition-all"></i>
          <a 
            href="https://www.linkedin.com/in/jhasmitha-d-145705395/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-300 hover:text-blue-400 transition-colors font-medium text-xs md:text-sm"
          >
            LinkedIn
          </a>
        </div>

        {/* GitHub */}
        <div className="flex flex-col items-center gap-2 md:gap-3 group w-full md:w-auto">
          <i className="fa-brands fa-github text-2xl md:text-3xl text-blue-500 group-hover:scale-110 transition-all"></i>
          <a 
            href="https://github.com/JhasmithaD" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-300 hover:text-blue-400 transition-colors font-medium text-xs md:text-sm"
          >
            GitHub
          </a>
        </div>
      </div>

      {/* Professional Identifier - Fluid sizing ensures no overflow */}
      <div className="mt-20 md:mt-24 w-full flex justify-center overflow-hidden">
        <p className="text-gray-600 font-mono uppercase whitespace-nowrap text-[min(2vw,10px)] tracking-[0.2em] sm:tracking-[0.4em] px-4">
          CSE Student | Rajalakshmi Engineering College | 2024 Batch
        </p>
      </div>
    </div>
  );    
};

export default Contact;