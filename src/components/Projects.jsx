import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const myProjects = [
    {
      title: "Hybrid AI Attendance System",
      tag: "AI & AUTOMATION",
      desc: "Developed a Hybrid AI Attendance System integrating facial recognition and automation.",
      tech: ["Python", "AI", "Real-time"],
      color: "bg-[#1C1C27]",
      initialX: -300, initialY: 0, z: 10
    },
    {
      title: "NGO Management System",
      tag: "FULL STACK",
      desc: "Developed a full-stack NGO Management System with automated donor tracking.",
      tech: ["Node.js", "Express.js", "MongoDB"],
      color: "bg-[#191924]",
      initialX: 300, initialY:0, z: 20
    },
    {
      title: "GitHub User Finder",
      tag: "API TOOL",
      desc: "Developed a GitHub User Finder tool using Python and GitHub API.",
      tech: ["Python", "GitHub API", "REST"],
      color: "bg-[#171721]",
      initialX: -300, initialY: 0, z: 30
    }
  ];

  return (
    <section id="projects" className="relative w-full bg-[#111]">
      {/* Header Section */}
      <div className="py-20 text-center relative z-50">
        <h2 className="text-4xl md:text-5xl font-black text-[#854CE6] italic">
          Projects
        </h2>
      </div>

      {/* Sticky Cards Logic */}
      <div className="flex flex-col relative">
        {myProjects.map((p, i) => (
          <div 
            key={i} 
            className="sticky top-20 h-screen w-full flex items-center justify-center px-4 overflow-hidden" 
            style={{ zIndex: p.z }}
          >
            <motion.div 
              initial={{ opacity: 0, x: p.initialX || 0, y: p.initialY || 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              // Education wale code ki tarah amount 0.01 rakha hai
              viewport={{ once: false, amount: 0.01 }} 
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`${p.color} min-h-[50vh] md:h-[65vh] w-full max-w-5xl rounded-[30px] border border-[#854CE6]/20 p-8 shadow-2xl flex flex-col justify-center relative group`}
            >
              {/* Card Header */}
              <div className="flex justify-between items-start">
                <span className="text-[#854CE6] font-mono text-[10px] font-bold uppercase tracking-widest">
                  {p.tag}
                </span>
                <div className="p-3 bg-black/20 rounded-full text-white group-hover:bg-[#854CE6] transition-all">
                   <ArrowUpRight size={20} />
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-3xl md:text-6xl font-black text-white mt-4 tracking-tighter leading-tight">
                {p.title}
              </h3>
              
              <p className="text-gray-400 text-sm md:text-lg mt-4 max-w-2xl leading-relaxed">
                {p.desc}
              </p>

              {/* Tech Stack - Bottom Section */}
              <div className="mt-8 flex flex-wrap gap-2">
                {p.tech.map((t, idx) => (
                  <span key={idx} className="px-3 py-1 bg-black/40 text-gray-300 rounded-lg text-[10px] font-medium border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Gap at the end */}
      <div className="h-[10vh]"></div>
    </section>
  );
};

export default Projects;