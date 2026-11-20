import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  BENTO_PROJECTS,
  JOURNAL_ENTRIES,
  RESUME_DATA,
  BentoProject,
  JournalEntry,
} from '../data/rudraData';
import { projectTechnicalProfiles } from '../components/ProjectTechnicalDepth';
import { ProjectDetailModal, JournalModal } from '../components/LandingModals';
import { ContactFooterSection } from '../components/ContactFooterSection';

interface WorkPageProps {
  onOpenContact: () => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onOpenContact }) => {
  const [selectedProject, setSelectedProject] = useState<BentoProject | null>(null);
  const [selectedJournal, setSelectedJournal] = useState<JournalEntry | null>(null);
  const [filter, setFilter] = useState<'all' | 'ai' | 'robotics'>('all');

  const filteredProjects = BENTO_PROJECTS.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'ai') {
      return project.id === 'atlascv' || project.id === 'eventfit';
    }
    return project.id === 'echogate' || project.id === 'foreflex';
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
                Archive &amp; Benchmarks
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-text-primary">
              Selected <span className="font-display italic font-normal">works</span>
            </h1>
            <p className="text-sm md:text-base text-muted mt-3 max-w-xl">
              Production AI systems, computer vision robotics, and technical benchmarks built across 2024–2026.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface border border-stroke self-start md:self-auto">
            {[
              { key: 'all', label: 'All Systems' },
              { key: 'ai', label: 'AI & Web' },
              { key: 'robotics', label: 'Robotics & CAD' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key as 'all' | 'ai' | 'robotics')}
                className={`px-4 py-1.5 rounded-full text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.key
                    ? 'bg-stroke/70 text-text-primary'
                    : 'text-muted hover:text-text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List with Technical Depth Progress Bars */}
        <div className="space-y-12 mb-24">
          {filteredProjects.map((project) => {
            const depthKey =
              project.id === 'atlascv'
                ? 'AtlasCV'
                : project.id === 'eventfit'
                ? 'EventFit AI'
                : project.id === 'echogate'
                ? 'ECHO-GATE Robotics'
                : null;
            const depthProfile = depthKey ? projectTechnicalProfiles[depthKey] : null;

            return (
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
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src !== project.fallbackImage) {
                          img.src = project.fallbackImage;
                        }
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>

                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>{project.stack}</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-muted mb-2">
                      <span>{project.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-display italic text-text-primary mb-3">
                      {project.title}
                    </h2>

                    <p className="text-sm sm:text-base text-muted leading-relaxed mb-5">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-primary/80 mb-6">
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

                    {/* Visual Progress Bars for Technical Depth */}
                    {depthProfile && (
                      <div className="border-t border-stroke pt-5 space-y-3.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted uppercase tracking-[0.2em]">
                            Technical Depth
                          </span>
                          <span className="font-display italic text-lg text-text-primary tabular-nums">
                            {depthProfile.overallScore} / 100
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {depthProfile.dimensions.map((dim) => (
                            <div key={dim.id} className="space-y-1.5">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-text-primary/85 truncate pr-2">
                                  {dim.name}
                                </span>
                                <span className="text-muted tabular-nums shrink-0">
                                  {dim.score}%
                                </span>
                              </div>
                              <div className="w-full h-1.5 bg-stroke rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${dim.score}%` }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.8, ease: 'easeOut' }}
                                  className="h-full rounded-full accent-gradient"
                                />
                              </div>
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
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Academic Java Foundations */}
        <div className="border-t border-stroke pt-14 mb-20">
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

        {/* Journal Archive */}
        <div className="border-t border-stroke pt-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-stroke" aria-hidden="true" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Writing
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-text-primary mb-8">
            Engineering <span className="font-display italic font-normal">notes</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {JOURNAL_ENTRIES.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedJournal(entry)}
                className="text-left p-6 rounded-2xl bg-surface/30 hover:bg-surface border border-stroke transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 text-xs text-muted mb-2">
                  <span>{entry.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.date}</span>
                </div>
                <h3 className="text-lg font-normal text-text-primary mb-2">
                  {entry.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {entry.excerpt}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ContactFooterSection onOpenContactModal={onOpenContact} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <JournalModal
        entry={selectedJournal}
        onClose={() => setSelectedJournal(null)}
      />
    </motion.main>
  );
};
