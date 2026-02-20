import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Full-Stack Development",
      icon: "fa-solid fa-code",
      skills: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"]
    },
    {
      title: "Data Science & ML",
      icon: "fa-solid fa-brain",
      skills: ["PyTorch", "NumPy", "Pandas", "TensorFlow", "CNN", "EDA"]
    },
    {
      title: "Tools & DevOps",
      icon: "fa-solid fa-gears",
      skills: ["Git", "GitHub", "Microsoft Azure", "Vite"]
    }
  ];

  const softSkills = [
    {
      name: "Strategic Diplomacy",
      desc: "Experience in crisis management and negotiation from Model UN committees.",
      icon: "fa-solid fa-handshake-simple"
    },
    {
      name: "Analytical Thinking",
      desc: "Approaching complex algorithmic problems with a data-driven mindset.",
      icon: "fa-solid fa-magnifying-glass-chart"
    },
    {
      name: "Project Management",
      desc: "Organizing workflows from concept to deployment in MERN stack projects.",
      icon: "fa-solid fa-list-check"
    },
    {
      name: "Adaptability",
      desc: "Quickly mastering new technologies across Data Science, AI, and DevOps.",
      icon: "fa-solid fa-sliders"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 space-y-16 md:space-y-24">
      {/* Technical Skills Section */}
      <div>
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-10 md:mb-16 text-white">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((cat, index) => (
            <div key={index} className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl hover:border-blue-500/50 transition-colors group">
              <i className={`${cat.icon} text-3xl md:text-4xl text-blue-500 mb-4 md:mb-6 group-hover:scale-110 transition-transform inline-block`}></i>
              <h3 className="text-xl md:text-2xl font-semibold mb-4 text-white">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(skill => (
                  <span key={skill} className="bg-gray-800 text-gray-300 px-2.5 py-1 rounded-md text-[11px] md:text-sm border border-gray-700 whitespace-nowrap">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Non-Technical Skills Section */}
      <div>
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-10 md:mb-16 text-white">Beyond the Code</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {softSkills.map((skill, index) => (
            <div key={index} className="p-5 md:p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-blue-500/5 transition-all group">
              <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                <i className={`${skill.icon} text-lg md:text-xl`}></i>
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2 text-white">{skill.name}</h3>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;