import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BENTO_PROJECTS, BentoProject } from '../data/rudraData';

interface SelectedWorksSectionProps {
  onSelectProject: (project: BentoProject) => void;
}

export const SelectedWorksSection: React.FC<SelectedWorksSectionProps> = ({
  onSelectProject,
}) => {
  return (
    <section id="work" className="bg-bg py-12 md:py-16 relative z-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-10 md:mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-stroke" aria-hidden="true" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Selected Work
            </span>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-light tracking-tight text-text-primary">
                Featured <span className="font-display italic font-normal">projects</span>
              </h2>
              <p className="text-sm md:text-base text-muted mt-3 max-w-lg">
                Three live software systems—from transactional Java 17 backends to production AI career and campus styling tools.
              </p>
            </div>

            <Link
              to="/work"
              className="hidden md:inline-flex relative group rounded-full shrink-0"
            >
              <span
                aria-hidden="true"
                className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke group-hover:border-transparent bg-surface px-5 py-2.5 text-xs sm:text-sm text-text-primary transition-colors duration-300 whitespace-nowrap">
                <span>View all work</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </motion.div>

        {/* Bento Grid (12 / 6 + 6 for 3 Live Systems) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {BENTO_PROJECTS.map((project, index) => {
            const colSpanClass =
              project.span === 'full'
                ? 'md:col-span-12 md:h-[440px] lg:h-[460px]'
                : project.span === 'half'
                ? 'md:col-span-6 md:h-[380px] lg:h-[410px]'
                : project.span === 'wide'
                ? 'md:col-span-7 md:h-[400px] lg:h-[430px]'
                : 'md:col-span-5 md:h-[400px] lg:h-[430px]';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                viewport={{ once: true, margin: '-60px' }}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className={`${colSpanClass} relative group bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer aspect-[4/3] md:aspect-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]`}
              >
                {/* Background Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.src !== project.fallbackImage) {
                      img.src = project.fallbackImage;
                    }
                  }}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Halftone Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 halftone-overlay opacity-20 mix-blend-multiply pointer-events-none"
                />

                {/* Bottom readability scrim + quiet unboxed caption */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none transition-opacity duration-300 group-hover:opacity-0"
                />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-white/70 mb-1">
                      <span>{project.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-normal text-text-primary tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-xs text-white/60 tabular-nums shrink-0">
                    {project.year}
                  </span>
                </div>

                {/* Hover Blur Veil + Animated Gradient Border Pill */}
                <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-all duration-500 flex flex-col items-center justify-center p-6 text-center">
                  <div className="relative p-[1.5px] rounded-full accent-gradient-animated shadow-2xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="bg-white text-bg px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap">
                      View —{' '}
                      <span className="font-display italic text-base">
                        {project.title}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-xs sm:text-sm text-text-primary/80 max-w-sm line-clamp-2">
                    {project.summary}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Mobile "View all work" link */}
        <div className="mt-8 flex justify-center md:hidden">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-2.5 text-xs text-text-primary"
          >
            <span>View all work</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
