import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/data';
import { fadeIn, staggerContainer } from '../animations/variants';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          variants={staggerContainer(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div variants={fadeIn("up", "tween", 0.1, 0.5)} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-sora mb-4">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {portfolioData.projects.map((project, index) => (
              <motion.div 
                key={index}
                variants={fadeIn("up", "tween", 0.2 + (index * 0.1), 0.5)}
                className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10 duration-300"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Project Info */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold font-sora text-text mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-text/70 text-sm mb-4 line-clamp-3">{project.description}</p>
                  
                  <div className="mb-4">
                     <p className="text-xs font-semibold text-text mb-2 uppercase tracking-wider">Features</p>
                     <div className="flex flex-wrap gap-1">
                        {project.features.slice(0, 3).map((feature, i) => (
                          <span key={i} className="text-[10px] px-2 py-1 bg-background rounded-md text-text/80">{feature}</span>
                        ))}
                        {project.features.length > 3 && (
                          <span className="text-[10px] px-2 py-1 bg-background rounded-md text-text/80">+{project.features.length - 3} more</span>
                        )}
                     </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech, i) => (
                        <span key={i} className="text-xs text-accent font-medium">{tech}</span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      {project.github !== '#' && (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-2 text-sm font-medium text-text hover:text-primary transition-colors"
                        >
                          <FiGithub /> Code
                        </a>
                      )}
                      {project.liveDemo !== '#' && (
                        <a 
                          href={project.liveDemo} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-2 text-sm font-medium text-text hover:text-accent transition-colors"
                        >
                          <FiExternalLink /> Live Demo
                        </a>
                      )}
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

export default Projects;
