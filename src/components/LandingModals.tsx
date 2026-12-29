import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2, Send } from 'lucide-react';
import {
  BentoProject,
  JournalEntry,
  ExplorationItem,
  RUDRA_PROFILE,
} from '../data/rudraData';

/* 1. Project Case Study Lightbox Modal */
interface ProjectDetailModalProps {
  project: BentoProject | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  const gallery = project?.gallery?.length
    ? project.gallery
    : project
    ? [{ src: project.image, caption: project.title }]
    : [];

  const currentSlide = gallery[activeSlide] || gallery[0];

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative z-10 w-full max-w-3xl bg-surface border border-stroke rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-bg/80 backdrop-blur-md border border-white/10 text-text-primary flex items-center justify-center hover:bg-white hover:text-bg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full bg-bg overflow-hidden relative">
              <img
                src={currentSlide?.src || project.image}
                alt={currentSlide?.caption || project.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src !== project.fallbackImage) {
                    img.src = project.fallbackImage;
                  }
                }}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
              {gallery.length > 1 && (
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-white/80 truncate">
                    {currentSlide?.caption}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {gallery.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                          idx === activeSlide
                            ? 'bg-white text-bg font-medium'
                            : 'bg-black/60 text-white/80 hover:bg-black/80'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted mb-2">
                  <span>{project.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.timeline}</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-display italic text-text-primary">
                  {project.title}
                </h3>
                <p className="text-xs text-[#89AACC] mt-1">{project.role}</p>
                <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-stroke py-4">
                <div>
                  <span className="text-xs text-muted block mb-1">Stack</span>
                  <span className="text-xs sm:text-sm text-text-primary">
                    {project.stack}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-muted block mb-1">Verified Evidence</span>
                  <span className="text-xs sm:text-sm text-text-primary font-mono">
                    {project.metrics.join(' · ')}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-muted block mb-1">Status</span>
                  <span className="text-xs sm:text-sm text-text-primary">
                    {project.status}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs text-muted uppercase tracking-[0.2em] mb-3">
                  Key Engineering Details
                </h4>
                <ul className="space-y-2 text-sm text-text-primary/85">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full border border-stroke text-xs text-muted hover:text-text-primary transition-colors cursor-pointer"
                >
                  Close
                </button>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-stroke text-xs text-text-primary hover:border-[#89AACC] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-text-primary text-bg text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    <span>Launch Live App</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* 2. Journal Reader Modal */
interface JournalModalProps {
  entry: JournalEntry | null;
  onClose: () => void;
}

export const JournalModal: React.FC<JournalModalProps> = ({ entry, onClose }) => {
  useEffect(() => {
    if (!entry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entry, onClose]);

  return (
    <AnimatePresence>
      {entry && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />
          <motion.article
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            className="relative z-10 w-full max-w-2xl bg-surface border border-stroke rounded-3xl p-6 sm:p-10 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-bg border border-stroke text-text-primary flex items-center justify-center hover:bg-white hover:text-bg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-xs text-muted mb-3">
              <span>{entry.category}</span>
              <span aria-hidden="true">·</span>
              <span>{entry.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{entry.date}</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-display italic text-text-primary leading-tight mb-6 pr-8">
              {entry.title}
            </h3>

            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-stroke mb-6 bg-bg">
              <img
                src={entry.image}
                alt={entry.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 text-sm sm:text-base text-text-primary/85 leading-relaxed">
              {entry.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-stroke flex items-center justify-between gap-4 text-xs text-muted">
              <span>Written by {RUDRA_PROFILE.name}</span>
              <span>{entry.tags.join(' · ')}</span>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
};

/* 3. Exploration Lightbox Modal */
interface ExplorationLightboxProps {
  item: ExplorationItem | null;
  onClose: () => void;
}

export const ExplorationLightbox: React.FC<ExplorationLightboxProps> = ({
  item,
  onClose,
}) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-lg cursor-pointer"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="relative z-10 max-w-3xl w-full bg-surface border border-stroke rounded-3xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-bg/80 backdrop-blur-md border border-white/10 text-text-primary flex items-center justify-center hover:bg-white hover:text-bg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-full max-h-[65vh] bg-bg overflow-hidden flex items-center justify-center">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full max-h-[65vh] object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-stroke">
              <div>
                <div className="flex items-center gap-2 text-xs text-muted mb-1">
                  <span>{item.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.year}</span>
                </div>
                <h4 className="text-lg sm:text-xl font-display italic text-text-primary">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted mt-1">{item.caption}</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* 4. Editorial Contact Modal */
interface EditorialContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EditorialContactModal: React.FC<EditorialContactModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    scope: 'AI & LLM Platform',
    message: '',
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', scope: 'AI & LLM Platform', message: '' });
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="relative z-10 w-full max-w-lg bg-surface border border-stroke rounded-3xl p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-bg border border-stroke text-text-primary flex items-center justify-center hover:bg-white hover:text-bg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#4E85BF]/20 border border-[#89AACC]/40 flex items-center justify-center text-[#89AACC]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display italic text-text-primary">
                  Note received
                </h3>
                <p className="text-sm text-muted max-w-xs">
                  Thank you for reaching out. Rudra will respond directly via {RUDRA_PROFILE.email}.
                </p>
              </div>
            ) : (
              <div>
                <span className="text-xs text-muted uppercase tracking-[0.25em] block mb-2">
                  Direct Inquiry
                </span>
                <h3 className="text-3xl font-display italic text-text-primary mb-2">
                  Start a conversation
                </h3>
                <p className="text-xs text-muted mb-6">
                  Or email directly at{' '}
                  <a
                    href={`mailto:${RUDRA_PROFILE.email}`}
                    className="text-text-primary underline underline-offset-4 hover:text-[#89AACC]"
                  >
                    {RUDRA_PROFILE.email}
                  </a>
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs text-muted mb-1.5">Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl bg-bg border border-stroke px-4 py-2.5 text-sm text-text-primary placeholder:text-muted/50 focus:outline-none focus:border-[#89AACC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">Email</label>
                    <input
                      type="email"
                      required
                      placeholder="you@domain.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl bg-bg border border-stroke px-4 py-2.5 text-sm text-text-primary placeholder:text-muted/50 focus:outline-none focus:border-[#89AACC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">Focus Area</label>
                    <select
                      value={form.scope}
                      onChange={(e) => setForm({ ...form, scope: e.target.value })}
                      className="w-full rounded-xl bg-bg border border-stroke px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-[#89AACC] cursor-pointer"
                    >
                      <option value="Java & Backend Architecture">Java &amp; Backend Architecture</option>
                      <option value="AI & LLM Platform">AI &amp; LLM Platform</option>
                      <option value="Full-Stack Web Engineering">Full-Stack Web Engineering</option>
                      <option value="Engineering Role / Collaboration">Engineering Role / Collaboration</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">Message</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Share context, timeline, or goals..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl bg-bg border border-stroke px-4 py-2.5 text-sm text-text-primary placeholder:text-muted/50 focus:outline-none focus:border-[#89AACC] resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full relative group rounded-full cursor-pointer mt-2"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-75 group-hover:opacity-100 transition-opacity"
                    />
                    <span className="relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-full bg-bg py-3 text-sm font-medium text-text-primary">
                      <span>Send message</span>
                      <Send className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
