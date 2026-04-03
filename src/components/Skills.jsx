import React, { useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: "HTML5", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" },
     { name: "Tailwind", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg" },
     { name: "React JS", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
    { name: "Java", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg" },
    { name: "JavaScript", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" },
    { name: "Node.js", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" },
    { name: "Express.js", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original-wordmark.svg" },
    { name: "MySQL", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg" },
    { name: "Git", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg" },
    { name: "Github", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg" }
  ];

  const [hoveredSkill, setHoveredSkill] = useState(null);
  const loopSkills = [...skills, ...skills, ...skills];

  return (
    <section id="skills" className="py-32 bg-[#0a0505] overflow-hidden text-white relative">
      <div className="max-w-7xl mx-auto px-6 text-center mb-20 relative z-10">
        <h2 className="text-5xl font-black italic tracking-tighter">
          Technical <span className="text-[#854CE6]">Skills</span>
        </h2>
        <p className="text-gray-500 mt-4 font-mono text-xs uppercase tracking-[0.3em]">
          Here are some of my skills on which I have been working on for the past 2 years.
        </p>
      </div>

      {/* Main Container */}
      <div className="flex w-full py-10 relative overflow-hidden group">
        
        {/* Animated Wrapper */}
        <motion.div 
          className="flex gap-6 whitespace-nowrap"
          animate={hoveredSkill ? {} : { x: ["0%", "-33.33%"] }} 
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          style={{ display: 'flex' }}
        >
          {loopSkills.map((skill, idx) => (
            <motion.div 
              key={idx}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              animate={{
                // Blur Effect: Jab kisi par mouse ho toh baaki blur [cite: 42]
                opacity: hoveredSkill && hoveredSkill !== skill.name ? 0.2 : 1,
                filter: hoveredSkill && hoveredSkill !== skill.name ? "blur(10px)" : "blur(0px)",
                scale: hoveredSkill === skill.name ? 1.15 : 1,
              }}
              className="flex items-center gap-4 px-6 py-3 bg-[#171721]/80 backdrop-blur-md border border-white/10 rounded-full cursor-pointer transition-all duration-300 hover:border-[#854CE6]/50 hover:bg-[#1c1c2b] shadow-lg"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full p-2">
                <img 
                  src={skill.icon} 
                  alt={skill.name} 
                  className={`w-full h-full object-contain ${skill.name === 'Express' ? 'invert' : ''}`} 
                />
              </div>
              <span className="text-lg font-bold tracking-tight pr-2">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Glow [cite: 36] */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-75 bg-[#854CE6]/10 blur-[120px] rounded-full pointer-events-none"></div>
    </section>
  );
};

export default Skills;