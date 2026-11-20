import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { JOURNAL_ENTRIES, JournalEntry } from '../../data/portfolioData';

export const Journal: React.FC = () => {
  const [activeEntry, setActiveEntry] = useState<JournalEntry | null>(null);

  const activeIndex = activeEntry
    ? JOURNAL_ENTRIES.findIndex((item) => item.id === activeEntry.id)
    : -1;

  const handleNext = () => {
    if (activeIndex === -1) return;
    setActiveEntry(JOURNAL_ENTRIES[(activeIndex + 1) % JOURNAL_ENTRIES.length]);
  };

  const handlePrev = () => {
    if (activeIndex === -1) return;
    setActiveEntry(
      JOURNAL_ENTRIES[(activeIndex - 1 + JOURNAL_ENTRIES.length) % JOURNAL_ENTRIES.length]
    );
  };

  return (
    <section id="journal" className="bg-bg py-16 md:py-24 relative">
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
                Journal
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-text-primary">
              Recent <span className="font-display italic">thoughts</span>
            </h2>

            <p className="text-sm md:text-base text-muted mt-3 max-w-md">
              Notes on interaction design, nocturnal interfaces, typography, and motion craft.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveEntry(JOURNAL_ENTRIES[0])}
            className="hidden md:inline-flex relative group items-center rounded-full cursor-pointer shrink-0"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke group-hover:border-transparent bg-bg px-6 py-3 text-sm text-text-primary transition-colors duration-300 whitespace-nowrap">
              <span>View all</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>
        </motion.div>

        {/* 4 Journal Entries */}
        <div className="flex flex-col gap-4">
          {JOURNAL_ENTRIES.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.06,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: '-60px' }}
              onClick={() => setActiveEntry(entry)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveEntry(entry);
                }
              }}
              tabIndex={0}
              role="button"
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 p-4 sm:pr-8 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
            >
              <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shrink-0 border border-stroke bg-bg">
                  <img
                    src={entry.image}
                    alt={entry.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg md:text-xl font-normal text-text-primary group-hover:text-white transition-colors truncate">
                    {entry.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted truncate mt-1">
                    {entry.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 pl-20 sm:pl-0 shrink-0">
                <div className="flex items-center gap-2 text-xs text-muted whitespace-nowrap tabular-nums">
                  <span>{entry.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.date}</span>
                </div>

                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full border border-stroke group-hover:border-[#89AACC] flex items-center justify-center text-muted group-hover:text-text-primary transition-all duration-300"
                >
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setActiveEntry(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-surface border border-stroke rounded-3xl p-6 sm:p-10 shadow-2xl my-auto"
            >
              <div className="flex items-center justify-between gap-4 border-b border-stroke pb-5 mb-6">
                <div className="flex items-center gap-2 text-xs text-muted tabular-nums">
                  <span>{activeEntry.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEntry.date}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveEntry(null)}
                  aria-label="Close article"
                  className="w-9 h-9 rounded-full border border-stroke bg-bg text-text-primary flex items-center justify-center hover:border-[#89AACC] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={activeEntry.image}
                  alt={activeEntry.title}
                  className="w-16 h-16 rounded-2xl object-cover border border-stroke shrink-0"
                />
                <h3 className="text-2xl sm:text-3xl font-display italic text-text-primary leading-tight">
                  {activeEntry.title}
                </h3>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
                {activeEntry.content.map((paragraph, index) => (
                  <p key={index} className="text-text-primary/85">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="flex items-center justify-between pt-8 mt-8 border-t border-stroke">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-2 text-xs text-muted hover:text-text-primary transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous note</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 text-xs text-muted hover:text-text-primary transition-colors cursor-pointer"
                >
                  <span>Next note</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
