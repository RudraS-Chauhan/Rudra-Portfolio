import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  BENTO_PROJECTS,
  RESUME_DATA,
  BentoProject,
} from '../data/rudraData';
import { ProjectDetailModal } from '../components/LandingModals';
import { ContactFooterSection } from '../components/ContactFooterSection';

interface WorkPageProps {
  onOpenContact: () => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onOpenContact }) => {
  const [selectedProject, setSelectedProject] = useState<BentoProject | null>(null);
  const [filter, setFilter] = useState<'all' | 'java' | 'ai'>('all');

  const filteredProjects = BENTO_PROJECTS.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'java') return project.id === 'shareshelf';
    return project.id === 'atlascv' || project.id === 'eventfit';
  });

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="bg-bg text-text-primary min-h-screen pt-28 md:pt-36"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pb-20">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-muted hover:text-text-primary transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to overview</span>
        </Link>

        {/* Page Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-stroke pb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" aria-hidden="true" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Shipped Software
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-text-primary">
              Selected <span className="font-display italic font-normal">works</span>
            </h1>
            <p className="text-sm md:text-base text-muted mt-3 max-w-xl">
              Three live deployed systems—ShareShelf, AtlasCV, and EventFit AI—plus foundational Java projects.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface border border-stroke self-start md:self-auto">
            {[
              { key: 'all', label: 'All 3 Systems' },
              { key: 'java', label: 'Java & Backend' },
              { key: 'ai', label: 'AI & Web' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key as 'all' | 'java' | 'ai')}
                className={`px-4 py-1.5 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.key
                    ? 'bg-text-primary text-bg font-medium'
                    : 'text-muted hover:text-text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List with Verified Architecture Layers */}
        <div className="space-y-12 mb-24">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-surface/40 border border-stroke rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 space-y-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-stroke bg-bg group cursor-pointer block"
                >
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
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </button>

                <div className="flex items-center justify-between gap-4 text-xs text-muted">
                  <span>{project.stack}</span>
                  <span className="tabular-nums shrink-0">{project.timeline}</span>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted mb-2">
                    <span>{project.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-display italic text-text-primary mb-3">
                    {project.title}
                  </h2>

                  <p className="text-sm sm:text-base text-muted leading-relaxed mb-5">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-primary/85 mb-6 font-mono">
                    {project.metrics.map((metric, i) => (
                      <React.Fragment key={metric}>
                        <span>{metric}</span>
                        {i < project.metrics.length - 1 && (
                          <span aria-hidden="true" className="text-muted">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Verified Architecture Steps (replaces arbitrary score percentages) */}
                  {project.architectureSteps && (
                    <div className="border-t border-stroke pt-5 space-y-3">
                      <p className="text-xs text-muted uppercase tracking-[0.2em]">
                        System Architecture
                      </p>
                      <div className="divide-y divide-stroke/70">
                        {project.architectureSteps.map((step) => (
                          <div key={step.layer} className="py-2.5">
                            <div className="flex items-baseline justify-between gap-3">
                              <span className="text-xs sm:text-sm font-medium text-text-primary">
                                <span className="font-mono text-[#89AACC] mr-2">
                                  {step.layer}.
                                </span>
                                {step.title}
                              </span>
                              <span className="text-xs font-mono text-muted shrink-0 hidden sm:inline">
                                {step.tech}
                              </span>
                            </div>
                            <p className="text-xs text-muted mt-1 leading-relaxed">
                              {step.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="px-5 py-2.5 rounded-full border border-stroke bg-bg hover:border-[#89AACC] text-xs text-text-primary transition-colors cursor-pointer"
                  >
                    Read Case Study
                  </button>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-text-primary text-bg text-xs font-medium hover:opacity-90 transition-opacity"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-stroke bg-surface hover:border-[#89AACC] text-xs text-text-primary transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Academic Java Foundations */}
        <div className="border-t border-stroke pt-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-stroke" aria-hidden="true" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Core Foundations
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-text-primary mb-8">
            Java &amp; Systems <span className="font-display italic font-normal">foundations</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {RESUME_DATA.academicJavaProjects.map((item) => (
              <div
                key={item.name}
                className="p-6 rounded-2xl bg-surface/40 border border-stroke flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-xs text-muted">{item.stack}</span>
                  <h3 className="text-lg font-medium text-text-primary mt-1">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-2 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ContactFooterSection onOpenContactModal={onOpenContact} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </motion.main>
  );
};
