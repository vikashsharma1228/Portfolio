import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-100 bg-[#1a0f0f]/90 backdrop-blur-lg border-b border-white/5 py-3 px-4 md:px-16 flex justify-between items-center text-white">
      
      {/* Logo */}
      <div className="text-xl md:text-2xl font-black tracking-tighter cursor-pointer shrink-0">
  <span className="bg-gradient-to-r from-pink-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent animate-gradient-x transition-all duration-500">
    VIKASH.SHARMA
  </span>
</div>
      {/* Desktop Links */}
      <div className="hidden lg:flex gap-8 text-sm font-medium tracking-wide text-gray-300">
        <a href="#home" className="hover:text-white transition underline-offset-4 hover:underline">Home</a>
        <a href="#skills" className="hover:text-white transition underline-offset-4 hover:underline">Skills</a>
        <a href="#projects" className="hover:text-white transition underline-offset-4 hover:underline">Projects</a>
        <a href="#education" className="hover:text-white transition underline-offset-4 hover:underline">Education</a>
      </div>

      {/* Right Side Section */}
      <div className="flex items-center gap-3">
        
        {/* Desktop ONLY Button (md:block matlab laptop/tablet) */}
        <a href="#contact" className="hidden md:block">
          <button className="px-6 py-2 bg-white text-black rounded-full text-xs font-bold hover:bg-gray-200 transition shadow-lg active:scale-95">
            Let's Talk
          </button>
        </a>

        {/* Mobile Connect Icons (Sirf Mobile/Small Tablet ) */}
        <div className="flex md:hidden items-center gap-2">
          <a 
            href="https://wa.me/919471438309" 
            target="_blank" 
            rel="noreferrer" 
            className="p-2 bg-green-500/10 text-green-400 rounded-full border border-green-500/20 active:bg-green-500 active:text-white transition-all"
          >
            <MessageCircle size={18} />
          </a>
          <a 
            href="tel:+919471438309" 
            className="p-2 bg-cyan-500/10 text-cyan-400 rounded-full border border-cyan-500/20 active:bg-cyan-500 active:text-white transition-all"
          >
            <Phone size={18} />
          </a>
        </div>

        {/* Hamburger Menu Toggle (Mobile Menu) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white p-1 hover:bg-white/5 rounded-md transition"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#1a0f0f]/98 border-b border-white/5 flex flex-col p-6 gap-6 lg:hidden animate-in slide-in-from-top duration-300 shadow-2xl">
          <a href="#home" onClick={() => setIsOpen(false)} className="text-xl font-bold border-b border-white/5 pb-2">Home</a>
          <a href="#skills" onClick={() => setIsOpen(false)} className="text-xl font-bold border-b border-white/5 pb-2">Skills</a>
          <a href="#projects" onClick={() => setIsOpen(false)} className="text-xl font-bold border-b border-white/5 pb-2">Projects</a>
          <a href="#education" onClick={() => setIsOpen(false)} className="text-xl font-bold border-b border-white/5 pb-2">Education</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="text-xl font-bold text-[#854CE6]">Contact Me</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;