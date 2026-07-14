import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/data';
import { fadeIn, staggerContainer } from '../animations/variants';

const Education = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          variants={staggerContainer(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeIn("up", "tween", 0.1, 0.5)} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-sora mb-4">
              My <span className="text-primary">Education</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {portfolioData.education.map((edu, index) => (
              <motion.div 
                key={index}
                variants={fadeIn("up", "tween", 0.2 + (index * 0.1), 0.5)}
                className="glass p-6 md:p-8 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-primary/50 transition-colors"
              >
                <div>
                  <h3 className="text-xl font-bold font-sora text-text mb-1">{edu.degree}</h3>
                  <h4 className="text-md text-accent font-medium mb-1">{edu.major}</h4>
                  <p className="text-sm text-text/70">{edu.institution}</p>
                </div>
                <div className="px-4 py-2 bg-primary/10 rounded-full border border-primary/20 text-primary text-sm font-medium whitespace-nowrap">
                  {edu.year}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
