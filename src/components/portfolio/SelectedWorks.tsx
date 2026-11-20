import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, X, ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, FeaturedProject } from '../../data/portfolioData';

export const SelectedWorks: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const navigate = useNavigate();

  return (
    <section id="work" className="bg-bg py-12 md:py-16 relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" aria-hidden="true" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Selected Work
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-text-primary">
              Featured <span className="font-display italic">projects</span>
            </h2>

            <p className="text-sm md:text-base text-muted mt-3 max-w-md">
              A selection of projects I&apos;ve worked on, from concept to launch.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/work')}
            className="hidden md:inline-flex relative group items-center rounded-full cursor-pointer shrink-0"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke group-hover:border-transparent bg-bg px-6 py-3 text-sm text-text-primary transition-colors duration-300 whitespace-nowrap">
              <span>View all work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {FEATURED_PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: '-80px' }}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View ${project.title}`}
              className={`${
                project.colSpan === '7' ? 'md:col-span-7' : 'md:col-span-5'
              } ${
                project.aspectClass
              } bg-surface border border-stroke rounded-3xl overflow-hidden relative group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]`}
            >
              {/* Background Image */}
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Halftone Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                  backgroundSize: '4px 4px',
                }}
              />

              {/* Subtle bottom gradient for mobile legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent md:hidden pointer-events-none"
              />
              <div className="absolute bottom-5 left-6 md:hidden pointer-events-none">
                <p className="text-base text-text-primary font-medium">
                  View — <span className="font-display italic">{project.title}</span>
                </p>
              </div>

              {/* Hover Backdrop & Pill Label */}
              <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-all duration-300 flex items-center justify-center p-6">
                <div className="relative rounded-full p-[2px] accent-gradient-animated shadow-xl translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="bg-white text-bg rounded-full px-6 py-2.5 text-sm font-medium whitespace-nowrap">
                    View — <span className="font-display italic text-base">{project.title}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 flex md:hidden justify-center">
          <button
            type="button"
            onClick={() => navigate('/work')}
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm text-text-primary whitespace-nowrap cursor-pointer"
          >
            <span>View all work</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-surface border border-stroke rounded-3xl overflow-hidden shadow-2xl my-auto"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-bg">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-bg/80 border border-white/10 text-text-primary flex items-center justify-center hover:bg-bg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stroke pb-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-muted mb-2">
                      <span>{selectedProject.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedProject.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedProject.client}</span>
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-display italic text-text-primary">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      navigate('/work');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-text-primary border border-stroke hover:border-[#89AACC] rounded-full px-4 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Full Archive</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.2em] text-muted mb-3">
                      Deliverables
                    </h4>
                    <div className="text-sm text-text-primary space-y-1">
                      {selectedProject.deliverables.map((item) => (
                        <div key={item} className="text-text-primary/90">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.2em] text-muted mb-3">
                      Outcome
                    </h4>
                    <p className="text-sm text-text-primary/90 leading-relaxed">
                      {selectedProject.outcome}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
