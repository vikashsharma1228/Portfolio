import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] pt-24 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Background Subtle Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-150 h-50 bg-[#854CE6]/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Large Background Text Name */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <h2 className="text-6xl md:text-[8vw] font-black tracking-tighter text-white/5 leading-none select-none uppercase">
              VIKASH SHARMA
            </h2>
            <p className="text-gray-500 mt-4 font-mono text-xs tracking-[0.2em] uppercase">
              Full Stack Developer • AI Enthusiast • Problem Solver
            </p>
          </div>
          
          {/* Navigation Links */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="font-bold mb-6 text-[#854CE6] uppercase text-[10px] tracking-[0.3em]">Navigation</h4>
            <ul className="space-y-3 text-gray-400 text-sm font-medium">
              <li><a href="#home" className="hover:text-white transition-colors duration-300">Home</a></li>
              <li><a href="#skills" className="hover:text-white transition-colors duration-300">Skills</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors duration-300">Projects</a></li>
              <li><a href="#education" className="hover:text-white transition-colors duration-300">Education</a></li>
            </ul>
          </div>

          {/* Social/Connect Links */}
          <div className="col-span-1 md:col-span-3">
            <h4 className="font-bold mb-6 text-[#854CE6] uppercase text-[10px] tracking-[0.3em]">Connect</h4>
            <ul className="space-y-3 text-gray-400 text-sm font-medium">
              <li>
                <a href="https://linkedin.com/in/vikash-sharma28" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300 flex items-center gap-2">
                  LinkedIn <span className="text-[10px] opacity-50">↗</span>
                </a>
              </li>
              <li>
                <a href="https://github.com/vikashsharma1228" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300 flex items-center gap-2">
                  GitHub <span className="text-[10px] opacity-50">↗</span>
                </a>
              </li>
              <li>
                <a href="mailto:vikashsharma944641@gmail.com" className="hover:text-white transition-colors duration-300 flex items-center gap-2">
                  Email <span className="text-[10px] opacity-50">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:row justify-between items-center pt-8 border-t border-white/5 gap-6 text-center md:text-left">
          <p className="text-gray-600 text-[10px] font-mono uppercase tracking-[0.2em]">
            © 2026 VIKASH SHARMA • All Rights Reserved
          </p>
          
          <div className="flex gap-8 text-[9px] font-bold text-gray-500 tracking-widest uppercase">
            <span className="hover:text-[#854CE6] cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-[#854CE6] cursor-pointer transition">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;