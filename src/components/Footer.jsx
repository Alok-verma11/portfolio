import React from 'react';
import { portfolioData } from '../data/data';
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const { socials } = portfolioData.contact;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-background pt-16 pb-8 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Logo */}
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }} className="text-3xl font-bold text-text font-sora tracking-wide">
            <span className="text-primary">A</span>lok<span className="text-primary">.</span>
          </a>

          {/* Social Links */}
          <div className="flex gap-4">
            <a href={socials.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-text hover:text-primary hover:-translate-y-1 transition-all">
              <FiGithub size={20} />
            </a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-text hover:text-primary hover:-translate-y-1 transition-all">
              <FiLinkedin size={20} />
            </a>
            <a href={socials.twitter} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-text hover:text-primary hover:-translate-y-1 transition-all">
              <FiTwitter size={20} />
            </a>
            <a href={socials.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-text hover:text-primary hover:-translate-y-1 transition-all">
              <FiInstagram size={20} />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
          <p className="text-text/50 text-sm">
            &copy; {new Date().getFullYear()} Designed & Developed by Alok Verma
          </p>
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
            aria-label="Scroll to top"
          >
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
