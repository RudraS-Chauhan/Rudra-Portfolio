import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
  Code2,
  Award,
} from 'lucide-react';
import {
  BENTO_PROJECTS,
  CREDENTIALS_LIST,
  GITHUB_HIGHLIGHTS,
  RESUME_DATA,
  RESUME_PDF_PATH,
  RUDRA_PROFILE,
  SKILL_GROUPS,
  BentoProject,
} from '../data/rudraData';
import { AmbientCanvasBackground } from './AmbientCanvasBackground';

interface EngineeringShowcaseSectionProps {
  onSelectProject: (project: BentoProject) => void;
}

type TabKey = 'architecture' | 'skills' | 'github' | 'credentials';

const TABS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'architecture', label: 'Architecture', icon: <Layers className="w-3.5 h-3.5" /> },
  { key: 'skills', label: 'Technical Stack', icon: <Code2 className="w-3.5 h-3.5" /> },
  { key: 'github', label: 'GitHub & Live', icon: <Github className="w-3.5 h-3.5" /> },
  { key: 'credentials', label: 'Credentials', icon: <Award className="w-3.5 h-3.5" /> },
];

export const EngineeringShowcaseSection: React.FC<EngineeringShowcaseSectionProps> = ({
  onSelectProject,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('architecture');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('shareshelf');
  const [skillCategory, setSkillCategory] = useState<string>('all');

  const activeProject =
    BENTO_PROJECTS.find((p) => p.id === selectedProjectId) || BENTO_PROJECTS[0];

  const visibleSkillGroups =
    skillCategory === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === skillCategory);

  const githubUrl =
    RUDRA_PROFILE.socials.find((s) => s.name === 'GitHub')?.url ||
    'https://github.com/RudraS-Chauhan';

  return (
    <section
      id="engineering"
      className="relative bg-bg py-20 md:py-28 border-t border-stroke overflow-hidden"
    >
      {/* Subtle live animated node-grid background */}
      <AmbientCanvasBackground className="absolute inset-0 w-full h-full opacity-90" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" aria-hidden="true" />
              <span className="text-xs text-muted tracking-[0.22em] uppercase">
                Engineering Deep Dive
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-text-primary leading-[1.08] [text-wrap:balance]">
              How the systems are{' '}
              <span className="font-display italic font-normal">engineered</span>
            </h2>
            <p className="text-sm md:text-base text-muted mt-3 max-w-xl leading-relaxed">
              Verified architecture notes, real technical stack mapping, GitHub links, and credentials pulled straight from my shipped work.
            </p>
          </div>

          <a
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-2.5 rounded-full border border-stroke bg-surface/80 backdrop-blur-md text-xs sm:text-sm text-text-primary hover:border-[#89AACC] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5 text-[#89AACC]" />
            <span>Download Resume PDF</span>
          </a>
        </motion.div>

        {/* Interactive Segmented Tab Bar */}
        <div
          role="tablist"
          aria-label="Engineering showcase views"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface/80 backdrop-blur-md border border-stroke mb-10"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-text-primary text-bg font-medium'
                    : 'text-muted hover:text-text-primary'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Panel Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'architecture' && (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {/* Project selector row */}
              <div className="flex flex-wrap items-center gap-6 border-b border-stroke pb-4">
                {BENTO_PROJECTS.map((project) => {
                  const selected = project.id === activeProject.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className={`pb-2 -mb-[17px] border-b-2 text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'border-[#89AACC] text-text-primary font-medium'
                          : 'border-transparent text-muted hover:text-text-primary'
                      }`}
                    >
                      <span className="font-mono text-xs mr-2 opacity-60">
                        {project.number}.
                      </span>
                      {project.title}
                    </button>
                  );
                })}
              </div>

              {/* Split Content: Details + Preview / Flow */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Left: Architectural Flow */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted mb-2">
                      <span>{activeProject.timeline}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.role}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display italic text-text-primary mb-3">
                      {activeProject.title} — {activeProject.category}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed max-w-2xl">
                      {activeProject.summary}
                    </p>
                  </div>

                  {/* Clean hairline-separated layers (no nested boxes) */}
                  <div className="divide-y divide-stroke border-y border-stroke">
                    {activeProject.architectureSteps?.map((step) => (
                      <div
                        key={step.layer}
                        className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                      >
                        <div className="sm:col-span-4">
                          <span className="font-mono text-xs text-[#89AACC] mr-2 tabular-nums">
                            {step.layer}.
                          </span>
                          <span className="text-sm font-medium text-text-primary">
                            {step.title}
                          </span>
                        </div>
                        <p className="sm:col-span-6 text-xs sm:text-sm text-muted leading-relaxed">
                          {step.detail}
                        </p>
                        <span className="sm:col-span-2 text-xs text-text-primary/65 sm:text-right font-mono">
                          {step.tech.split('·')[0].trim()}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectProject(activeProject)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-text-primary text-bg text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <span>Open full case study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    {activeProject.link && (
                      <a
                        href={activeProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-text-primary hover:text-[#89AACC] transition-colors"
                      >
                        <span>Live site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {activeProject.repoUrl && (
                      <a
                        href={activeProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted hover:text-text-primary transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source on GitHub</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right: Live Screenshot / ShareShelf Architecture Visual */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden border border-stroke bg-surface/70 backdrop-blur-sm">
                    {activeProject.id === 'shareshelf' ? (
                      <ShareShelfVisualDiagram />
                    ) : (
                      <img
                        src={activeProject.image}
                        alt={`${activeProject.title} interface screenshot`}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (img.src !== activeProject.fallbackImage) {
                            img.src = activeProject.fallbackImage;
                          }
                        }}
                        className="w-full h-full object-cover object-top"
                      />
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
                      <p className="text-xs text-white/80 font-mono tabular-nums">
                        {activeProject.metrics.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {/* Category filter buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSkillCategory('all')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    skillCategory === 'all'
                      ? 'bg-stroke text-text-primary'
                      : 'text-muted hover:text-text-primary'
                  }`}
                >
                  All Areas
                </button>
                {SKILL_GROUPS.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setSkillCategory(group.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      skillCategory === group.id
                        ? 'bg-stroke text-text-primary'
                        : 'text-muted hover:text-text-primary'
                    }`}
                  >
                    {group.label}
                  </button>
                ))}
              </div>

              {/* Clean typographic matrix grounded in real projects */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                {visibleSkillGroups.map((group) => (
                  <div key={group.id}>
                    <h3 className="text-lg font-display italic text-text-primary pb-3 border-b border-stroke mb-2">
                      {group.label}
                    </h3>
                    <ul className="divide-y divide-stroke/70">
                      {group.skills.map((skill) => (
                        <li key={skill.name} className="py-3.5 space-y-1">
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="text-sm font-medium text-text-primary">
                              {skill.name}
                            </span>
                            <span className="text-xs text-[#89AACC] shrink-0 text-right">
                              {skill.usedIn}
                            </span>
                          </div>
                          <p className="text-xs text-muted leading-relaxed">
                            {skill.note}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'github' && (
            <motion.div
              key="github"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stroke pb-6">
                <div>
                  <h3 className="text-2xl font-display italic text-text-primary">
                    github.com/RudraS-Chauhan
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-1">
                    Verified live deployments and public source repositories. No mock metrics—click through to inspect the code or apps directly.
                  </p>
                </div>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start sm:self-auto px-5 py-2.5 rounded-full bg-text-primary text-bg text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Open GitHub Profile</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {GITHUB_HIGHLIGHTS.map((repo) => (
                  <div
                    key={repo.name}
                    className="flex flex-col justify-between p-6 rounded-2xl bg-surface/65 backdrop-blur-sm border border-stroke gap-5"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-muted">
                        <span>{repo.visibility}</span>
                        <span className="font-mono text-[#89AACC]">{repo.proof}</span>
                      </div>
                      <h4 className="text-xl font-medium text-text-primary">
                        {repo.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-muted leading-relaxed">
                        {repo.tagline}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-stroke/70">
                      <p className="text-xs font-mono text-text-primary/70">
                        {repo.stack}
                      </p>
                      <div className="flex items-center gap-4 text-xs">
                        {repo.liveUrl && (
                          <a
                            href={repo.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-text-primary hover:text-[#89AACC] transition-colors"
                          >
                            <span>Live App</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <a
                          href={repo.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-muted hover:text-text-primary transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Repository</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'credentials' && (
            <motion.div
              key="credentials"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              {/* Certifications */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs text-muted mb-4">
                  <ShieldCheck className="w-4 h-4 text-[#89AACC]" />
                  <span>Certifications &amp; Job Simulations</span>
                </div>
                <ul className="divide-y divide-stroke border-y border-stroke">
                  {CREDENTIALS_LIST.map((cred) => (
                    <li
                      key={`${cred.title}-${cred.issuer}`}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                    >
                      <div>
                        <span className="text-sm font-medium text-text-primary">
                          {cred.title}
                        </span>
                        <span className="text-xs text-muted ml-2">
                          · {cred.issuer}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-muted tabular-nums shrink-0">
                        {cred.date}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Leadership & Highlights */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <h3 className="text-lg font-display italic text-text-primary pb-3 border-b border-stroke mb-4">
                    Education
                  </h3>
                  <div className="space-y-4">
                    {RESUME_DATA.education.map((edu) => (
                      <div key={edu.degree}>
                        <p className="text-sm font-medium text-text-primary">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-muted mt-0.5">
                          {edu.institution} · {edu.period}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-display italic text-text-primary pb-3 border-b border-stroke mb-4">
                    Leadership &amp; Achievements
                  </h3>
                  <ul className="space-y-3 text-xs sm:text-sm text-muted leading-relaxed">
                    {RESUME_DATA.achievements.map((item) => (
                      <li key={item} className="pb-3 border-b border-stroke/50 last:border-0 last:pb-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

/* Crisp inline SVG architecture diagram used for ShareShelf until live screenshots are dropped in */
const ShareShelfVisualDiagram: React.FC = () => (
  <div className="w-full h-full flex flex-col justify-center p-6 sm:p-8 bg-bg/95">
    <div className="mb-4">
      <p className="text-xs font-mono text-[#89AACC]">ShareShelf Request Lifecycle</p>
      <p className="text-sm text-text-primary mt-0.5">Java 17 MVC / DAO · Atomic Handover Flow</p>
    </div>

    <svg
      viewBox="0 0 380 230"
      className="w-full h-auto"
      role="img"
      aria-label="ShareShelf MVC, JDBC transaction locking, QR handover, and MySQL architecture diagram"
    >
      {/* Connectors */}
      <g stroke="rgba(137,170,204,0.45)" strokeWidth="1.5" fill="none">
        <path d="M90 52 L190 52" />
        <path d="M290 52 L290 100" />
        <path d="M190 100 L190 148" />
        <path d="M190 124 L95 124 L95 148" />
        <path d="M190 124 L285 124 L285 148" />
      </g>

      {/* Nodes */}
      <rect x="14" y="24" width="128" height="56" rx="10" fill="#16181d" stroke="rgba(137,170,204,0.35)" />
      <text x="78" y="47" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontWeight="600">Student Client</text>
      <text x="78" y="64" textAnchor="middle" fill="#89aacc" fontSize="9.5">JSP / JSTL · QR UI</text>

      <rect x="190" y="24" width="176" height="56" rx="10" fill="#16181d" stroke="rgba(137,170,204,0.55)" />
      <text x="278" y="47" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontWeight="600">Servlets &amp; Auth</text>
      <text x="278" y="64" textAnchor="middle" fill="#89aacc" fontSize="9.5">PBKDF2 · PreparedStatements</text>

      <rect x="14" y="148" width="110" height="58" rx="10" fill="#16181d" stroke="rgba(137,170,204,0.3)" />
      <text x="69" y="172" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">QR Handover</text>
      <text x="69" y="189" textAnchor="middle" fill="#9ca3af" fontSize="9">Blind Ratings</text>

      <rect x="135" y="148" width="110" height="58" rx="10" fill="#16181d" stroke="rgba(137,170,204,0.55)" />
      <text x="190" y="172" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">TiDB / MySQL</text>
      <text x="190" y="189" textAnchor="middle" fill="#89aacc" fontSize="9">FOR UPDATE Lock</text>

      <rect x="256" y="148" width="110" height="58" rx="10" fill="#16181d" stroke="rgba(137,170,204,0.3)" />
      <text x="311" y="172" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">JUnit &amp; E2E</text>
      <text x="311" y="189" textAnchor="middle" fill="#9ca3af" fontSize="9">62 Unit/DB · 174 E2E</text>
    </svg>
  </div>
);
