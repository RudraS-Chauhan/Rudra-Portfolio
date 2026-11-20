import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Navbar } from '../components/portfolio/Navbar';
import { ContactFooter } from '../components/portfolio/ContactFooter';
import { FEATURED_PROJECTS, EXPLORATION_ITEMS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Interactive', 'Editorial', 'Identity', 'Studies'] as const;
type FilterCategory = (typeof CATEGORIES)[number];

export const Work: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterCategory>('All');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const archiveItems = [
    ...FEATURED_PROJECTS.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      year: p.year,
      client: p.client,
      image: p.image,
      summary: p.summary,
      tag: p.category.includes('Interactive')
        ? 'Interactive'
        : p.category.includes('Identity')
        ? 'Identity'
        : 'Editorial',
    })),
    ...EXPLORATION_ITEMS.slice(0, 2).map((e) => ({
      id: e.id,
      title: e.title,
      category: e.medium,
      year: e.year,
      client: 'Studio Lab',
      image: e.image,
      summary: 'Independent R&D study exploring motion physics, optical glass, and dark surface craft.',
      tag: 'Studies',
    })),
  ];

  const visibleItems =
    filter === 'All' ? archiveItems : archiveItems.filter((item) => item.tag === filter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
      className="min-h-screen bg-bg text-text-primary"
    >
      <Navbar activeSection="work" />

      <main className="pt-32 pb-20 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs text-muted hover:text-text-primary uppercase tracking-[0.2em] mb-10 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to overview</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs text-muted uppercase tracking-[0.3em] block mb-4">
              Archive &apos;24 — &apos;26
            </span>
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-text-primary">
              Selected <span className="font-display italic">works</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-surface border border-stroke rounded-full">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 text-xs rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  filter === cat
                    ? 'bg-text-primary text-bg font-medium'
                    : 'text-muted hover:text-text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {visibleItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="bg-surface border border-stroke rounded-3xl overflow-hidden group"
            >
              <div className="aspect-[16/10] overflow-hidden relative bg-bg">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                    backgroundSize: '4px 4px',
                  }}
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 text-xs text-muted mb-3">
                  <span>{item.category}</span>
                  <span className="tabular-nums">{item.year}</span>
                </div>
                <div className="flex items-center justify-between gap-4 mb-3">
                  <h2 className="text-2xl sm:text-3xl font-display italic text-text-primary">
                    {item.title}
                  </h2>
                  <span className="w-9 h-9 rounded-full border border-stroke flex items-center justify-center text-muted group-hover:text-text-primary group-hover:border-[#89AACC] transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-sm text-muted leading-relaxed">{item.summary}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </main>

      <ContactFooter />
    </motion.div>
  );
};

export default Work;
