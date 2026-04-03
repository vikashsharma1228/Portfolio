import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const educationData = [
    {
      institution: "Jai Narain College of Technology, Bhopal",
      degree: "B.Tech in Computer Science and Engineering",
      duration: "2022 - 2026",
      grade: "CGPA: 7.37 (SGPA: 8.21)",
      details: "Focus on DSA, OOP, and Full Stack Development.",
      initialX: -300, color: "bg-[#1C1C27]", z: 10
    },
    {
      institution: "Vimal High School, Jehanabad",
      degree: "12th Standard (BSEB Board)",
      duration: "2021-2022",
      grade: "Percentage: 67%",
      details: "Strong foundation in Science and Maths.",
      initialX: 300, color: "bg-[#191924]", z: 20
    },
    {
        institution: "Brilliant Public School, Jehanabad",
      degree: "10th Standard (CBSE Board)",
      duration: "2019-2020",
      grade: "Percentage: 68%",
      details: "Strong foundation in Science and Maths.",
      initialX: -300, color: "bg-[#191924]", z: 20
    }
  ];

  return (
    <section id="education" className="relative w-full bg-[#111]">
      <div className="py-20 text-center relative z-50">
        <h2 className="text-4xl md:text-5xl font-black text-[#854CE6] italic">Education </h2>
      </div>

      <div className="flex flex-col relative">
        {educationData.map((edu, i) => (
          <div key={i} className="sticky top-20 h-screen w-full flex items-center justify-center px-4 overflow-hidden" style={{ zIndex: edu.z }}>
            <motion.div 
              initial={{ opacity: 0, x: edu.initialX }}
              whileInView={{ opacity: 1, x: 0 }}
              // Amount ko 0.01 kiya hai taaki turant dikhe
              viewport={{ once: false, amount: 0.01 }} 
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`${edu.color} min-h-[50vh] md:h-[65vh] w-full max-w-4xl rounded-[30px] border border-[#854CE6]/20 p-8 shadow-2xl flex flex-col justify-center relative`}
            >
              <span className="text-[#854CE6] font-mono text-[10px] font-bold uppercase">{edu.duration}</span>
              <h3 className="text-2xl md:text-4xl font-black text-white mt-4 tracking-tighter leading-tight">{edu.institution}</h3>
              <p className="text-lg md:text-xl font-bold text-gray-300 mt-1 italic">{edu.degree}</p>
              <div className="mt-6 p-4 bg-black/30 rounded-xl border border-white/5">
                <p className="text-[#854CE6] font-bold text-sm">{edu.grade}</p>
                <p className="text-gray-400 text-xs md:text-sm mt-2">{edu.details}</p>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
      <div className="h-[10vh]"></div>
    </section>
  );
};

export default Education;