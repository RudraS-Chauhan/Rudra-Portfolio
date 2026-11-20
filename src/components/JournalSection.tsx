import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { JOURNAL_ENTRIES, JournalEntry } from '../data/rudraData';

interface JournalSectionProps {
  onSelectJournal: (entry: JournalEntry) => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({
  onSelectJournal,
}) => {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24 relative z-10">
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
              Journal
            </span>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-light tracking-tight text-text-primary">
                Recent <span className="font-display italic font-normal">thoughts</span>
              </h2>
              <p className="text-sm md:text-base text-muted mt-3 max-w-lg">
                Engineering notes on LLM schema determinism, 30+ FPS computer vision, and offline systems.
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
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </motion.div>

        {/* 4 Journal Entries as Horizontal Pills */}
        <div className="flex flex-col gap-4">
          {JOURNAL_ENTRIES.map((entry, idx) => (
            <motion.button
              key={entry.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.07,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: '-50px' }}
              onClick={() => onSelectJournal(entry)}
              className="w-full text-left group flex items-center justify-between gap-4 sm:gap-6 p-4 sm:pr-6 rounded-[40px] sm:rounded-full bg-surface/30 hover:bg-surface border border-stroke transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
            >
              <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-stroke shrink-0 bg-bg">
                  <img
                    src={entry.image}
                    alt={entry.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg md:text-xl font-normal text-text-primary group-hover:text-white transition-colors truncate sm:whitespace-normal">
                    {entry.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted mt-1 flex-wrap">
                    <span>{entry.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.date}</span>
                  </div>
                </div>
              </div>

              <span className="w-10 h-10 rounded-full border border-stroke group-hover:border-transparent relative flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <span className="relative z-10 w-[calc(100%-2px)] h-[calc(100%-2px)] rounded-full bg-surface flex items-center justify-center text-muted group-hover:text-text-primary transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
