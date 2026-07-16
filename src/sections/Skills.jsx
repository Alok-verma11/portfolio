import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/data';
import { fadeIn, staggerContainer } from '../animations/variants';

const Skills = () => {
  const { frontend, backend, tools, other } = portfolioData.skills;

  const SkillCategory = ({ title, skills, delay, progress = '85%' }) => (
    <motion.div 
      variants={fadeIn("up", "tween", delay, 0.5)}
      className="glass p-6 rounded-2xl"
    >
      <h3 className="text-xl font-bold font-sora text-primary mb-6 border-b border-white/10 pb-3">{title}</h3>
      <div className="grid grid-cols-2 gap-4">
        {skills.map((skill, index) => (
          <div key={index} className="flex flex-col gap-2">
             <div className="flex justify-between items-center text-sm">
                <span className="text-text/80 font-medium">{skill}</span>
             </div>
             {/* Simple progress bar representation */}
             <div className="w-full h-1.5 bg-background rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: progress }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: delay + (index * 0.1) }}
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                />
             </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          variants={staggerContainer(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeIn("up", "tween", 0.1, 0.5)} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-sora mb-4">
              Technical <span className="text-primary">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <SkillCategory title="Frontend" skills={frontend} delay={0.2} progress="90%" />
            <SkillCategory title="Backend" skills={backend} delay={0.3} progress="55%" />
            <SkillCategory title="Tools" skills={tools} delay={0.4} progress="80%" />
            <SkillCategory title="Other" skills={other} delay={0.5} progress="75%" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
