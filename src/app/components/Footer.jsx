import React from "react";
import { Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer border z-10 border-t-[#33353F] border-l-transparent border-r-transparent text-white">
      <div className="container p-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side - Name & Rights */}
        <div className="flex flex-col items-center md:items-start">
          <span className="font-semibold text-lg">Shivansh</span>
          <p className="text-slate-600 text-sm">All rights reserved.</p>
        </div>

        {/* Middle - Contact Info */}
        <div className="flex flex-col items-center text-slate-400 text-sm">
          <a href="tel:9104509717" className="hover:text-white">📞 9104509717</a>
          <a href="mailto:shivanahtrivedi@gmail.com" className="hover:text-white">
            ✉️ shivanahtrivedi@gmail.com
          </a>
        </div>

        {/* Right Side - Social Links */}
        <div className="flex gap-4">
          <a
            href="https://github.com/Trivedishivansh"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white text-slate-400"
          >
            <Github size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/shivansh00/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white text-slate-400"
          >
            <Linkedin size={22} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
