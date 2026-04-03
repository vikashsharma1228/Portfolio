import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import profileImg from "../assets/vikash form.jpg"; 


const Hero = () => {
 
  const resumeLink = "https://drive.google.com/file/d/1_KB0E4gEaiXk440AV2umUGZ5QrJkK78p/view?usp=drive_link"; 

  return (
    <section id="home" className="min-h-screen w-full pt-32 pb-10 flex flex-col items-center justify-start bg-[#111] text-white px-6 relative overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col lg:grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Profile Image Section */}
        <div className="flex justify-center w-full order-1">
          <div className="relative">
            <div className="absolute inset-0 bg-[#854CE6] blur-[60px] opacity-20"></div>
            <div className="w-64 h-64 md:w-112.5 md:h-112.5 border-2 border-[#854CE6]/30 rounded-full p-2 relative z-10 transition-all overflow-hidden">
              <div className="w-full h-full bg-[#171721] rounded-full overflow-hidden border border-white/5 flex items-center justify-center">
                <img 
                  src={profileImg} 
                  alt="Vikash Sharma"
                  className="w-full h-full object-cover object-top scale-110" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Text Section */}
        <div className="text-center lg:text-left w-full order-2 mt-8 md:mt-0 px-2">
          <h2 className="text-4xl md:text-7xl font-black mb-4 tracking-tighter leading-tight">
            Hi, I am <br className="hidden sm:block"/> 
            <span className="text-[#854CE6]">Vikash Sharma</span>
          </h2>
          
          <div className="text-xl md:text-3xl font-bold mb-6 text-gray-300 flex justify-center lg:justify-start gap-2 h-10">
            <span>I am a</span> 
            <span className="text-[#854CE6]">
              <Typewriter
                options={{
                  strings: [
                    'Full Stack Developer',
                    'Problem Solver',
                    'Java Programmer',
                    'AI Enthusiast'
                  ],
                  autoStart: true,
                  loop: true,
                  deleteSpeed: 50,
                  delay: 70,
                }}
              />
            </span>
          </div>

          <p className="text-gray-500 text-sm md:text-lg mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
            Computer Science Engineering student at JNCT, Bhopal. Adept in Java, React, MYSQL, Tailwind.
          </p>
          
          {/* Resume Button Updated to Anchor Tag */}
          <a 
            href={resumeLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 bg-[#854CE6] text-white rounded-full font-bold shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer no-underline"
          >
            Check Resume 
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;