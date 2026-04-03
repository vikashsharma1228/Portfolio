import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    // CRITICAL: Yahan apni Access Key paste karo jo email pe aayi hai
    formData.append("access_key", "fa565ffc-57bc-4f06-8323-56886c95cdcc");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message Sent Successfully! ✅");
      event.target.reset(); // Form khali karne ke liye
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#111] text-white flex justify-center">
      <div className="max-w-4xl w-full px-6 flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 italic">Contact <span className="text-[#854CE6]">Me</span></h2>
        <p className="text-gray-400 mb-12 text-center max-w-lg">
          Fill out the form below and I'll get back to you as soon as possible!
        </p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="w-full bg-[#171721] p-8 md:p-12 rounded-3xl border border-[#854CE6]/30 shadow-2xl"
        >
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
            Email Me 🚀
          </h3>

          <form onSubmit={onSubmit} className="space-y-6">
            {/* 'name' attributes zaroori hain email mein data dikhane ke liye */}
            <input 
              type="text" 
              name="name"
              required
              placeholder="Your Name" 
              className="w-full bg-transparent border border-gray-600 rounded-xl p-4 outline-none focus:border-[#854CE6] transition text-white"
            />
            
            <input 
              type="email" 
              name="email"
              required
              placeholder="Your Email" 
              className="w-full bg-transparent border border-gray-600 rounded-xl p-4 outline-none focus:border-[#854CE6] transition text-white"
            />
            
            <textarea 
              name="message"
              required
              rows="4" 
              placeholder="Your Message" 
              className="w-full bg-transparent border border-gray-600 rounded-xl p-4 outline-none focus:border-[#854CE6] transition text-white"
            ></textarea>
            
            <button 
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-[#854CE6] to-[#6b39c0] rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-lg"
            >
              Send
            </button>
          </form>

          {/* User ko batane ke liye ki message gaya ya nahi */}
          {result && (
            <motion.p 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="mt-6 text-center text-[#854CE6] font-semibold"
            >
              {result}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;