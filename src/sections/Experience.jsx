import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/data';
import { fadeIn, staggerContainer, slideIn } from '../animations/variants';

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          variants={staggerContainer(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeIn("up", "tween", 0.1, 0.5)} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-sora mb-4">
              My <span className="text-primary">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </motion.div>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-primary/30 transform md:-translate-x-1/2"></div>

            {portfolioData.experience.map((exp, index) => (
              <motion.div 
                key={index}
                variants={slideIn(index % 2 === 0 ? "left" : "right", "tween", 0.2, 0.6)}
                className={`flex flex-col md:flex-row relative mb-12 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-5px] md:left-1/2 top-6 w-3 h-3 bg-accent rounded-full transform md:-translate-x-1/2 z-10 shadow-[0_0_10px_#06B6D4]"></div>

                {/* Content Area */}
                <div className="w-full md:w-1/2 pl-8 md:pl-0 md:pr-12 md:text-right">
                   {/* If even index, it goes to the left side (md-row-reverse makes first child right, second child left... wait, let's keep it simple) */}
                </div>

                <div className={`w-full md:w-1/2 pl-8 md:px-12 ${index % 2 === 0 ? 'md:pr-12 md:pl-0 md:text-right' : 'md:pl-12 md:pr-0 text-left'}`}>
                  <div className="glass p-6 md:p-8 rounded-2xl hover:border-primary/50 transition-colors">
                    <h3 className="text-2xl font-bold text-text mb-1 font-sora">{exp.role}</h3>
                    <h4 className="text-lg text-primary font-medium mb-3">{exp.company}</h4>
                    <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm rounded-full mb-4">
                      {exp.duration}
                    </span>
                    
                    <div className="text-text/70 mb-4 text-sm text-left">
                      <p className="font-semibold text-text mb-2">Responsibilities:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        {exp.responsibilities.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="text-text/70 text-sm text-left">
                      <p className="font-semibold text-text mb-2">Achievements:</p>
                      <ul className="list-disc pl-5 space-y-1 text-accent">
                        {exp.achievements.map((item, i) => (
                          <li key={i}><span className="text-text/70">{item}</span></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
