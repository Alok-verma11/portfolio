import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/data';
import { fadeIn, staggerContainer } from '../animations/variants';

const About = () => {
  const { content } = portfolioData.about;

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          variants={staggerContainer(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeIn("up", "tween", 0.1, 0.5)} className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold font-sora mb-4">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </motion.div>

          <motion.div 
            variants={fadeIn("up", "tween", 0.3, 0.5)}
            className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden"
          >
            {/* Decorative element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl"></div>
            
            <p className="text-lg md:text-xl text-text/80 leading-relaxed font-poppins relative z-10 text-center">
              {content}
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div 
            variants={staggerContainer(0.2, 0.5)}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
          >
            {[
              { label: "Projects", value: portfolioData.statistics.projects },
              { label: "Technologies", value: portfolioData.statistics.technologies },
              { label: "Internships", value: portfolioData.statistics.internships },
              { label: "Focus", value: portfolioData.statistics.learning }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                variants={fadeIn("up", "tween", 0, 0.5)}
                className="glass p-6 rounded-2xl text-center group hover:-translate-y-2 transition-transform duration-300"
              >
                <h4 className="text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">{stat.value}</h4>
                <p className="text-text/70 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
