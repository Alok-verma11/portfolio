import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/data';
import { fadeIn, staggerContainer, zoomIn } from '../animations/variants';

const Hero = () => {
  const { name, roles, intro, icons } = portfolioData.hero;

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse pointer-events-none delay-700" />

      <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <motion.div
          variants={staggerContainer(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col gap-6"
        >
          <motion.div variants={fadeIn("up", "tween", 0.1, 0.5)}>
            <h2 className="text-xl md:text-2xl text-accent font-medium font-sora">
              Hi, I'm
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold font-sora mt-2 leading-tight">
              {name}
            </h1>
          </motion.div>

          <motion.div variants={fadeIn("up", "tween", 0.3, 0.5)} className="h-12">
            <h3 className="text-2xl md:text-3xl text-text/80 font-medium font-poppins">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Frontend Developer
              </span>
            </h3>
          </motion.div>

          <motion.p variants={fadeIn("up", "tween", 0.5, 0.5)} className="text-text/70 leading-relaxed max-w-lg">
            {intro}
          </motion.p>

          <motion.div variants={fadeIn("up", "tween", 0.7, 0.5)} className="flex flex-wrap gap-4 mt-4">
            <button
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 rounded-full bg-primary hover:bg-secondary text-white font-medium transition-colors shadow-[0_0_20px_rgba(99,102,241,0.4)]"
            >
              View Projects
            </button>
            <a 
              href="/resume.pdf" 
              download="Alok_Verma_Resume.pdf"
              className="px-8 py-3 rounded-full border border-primary/50 hover:border-primary text-text font-medium transition-colors inline-block"
            >
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        {/* Right Content - Abstract Dev Illustration */}
        <motion.div
          variants={zoomIn(0.4, 0.8)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative h-[400px] w-full flex items-center justify-center hidden md:flex"
        >
          <div className="relative w-80 h-80 rounded-full border border-white/10 glass flex items-center justify-center">
             <div className="w-64 h-64 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 blur-2xl absolute"></div>
             
             {/* Orbiting Icons */}
             {icons.map((icon, index) => {
               const angle = (index / icons.length) * (2 * Math.PI);
               const radius = 160;
               const x = Math.cos(angle) * radius;
               const y = Math.sin(angle) * radius;

               return (
                 <motion.div
                   key={index}
                   animate={{
                     rotate: 360,
                   }}
                   transition={{
                     duration: 20,
                     repeat: Infinity,
                     ease: "linear",
                   }}
                   className="absolute w-full h-full"
                 >
                   <div 
                     className="absolute w-12 h-12 glass rounded-full flex items-center justify-center text-xs font-bold shadow-lg"
                     style={{
                       left: `calc(50% + ${x}px - 24px)`,
                       top: `calc(50% + ${y}px - 24px)`,
                     }}
                   >
                     {icon.substring(0, 3)}
                   </div>
                 </motion.div>
               );
             })}

             <div className="text-6xl text-text font-bold opacity-80">&lt;/&gt;</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
