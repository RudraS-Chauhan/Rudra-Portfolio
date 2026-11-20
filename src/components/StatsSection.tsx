import React from 'react';
import { motion } from 'framer-motion';
import { RUDRA_STATS } from '../data/rudraData';

export const StatsSection: React.FC = () => {
  return (
    <section id="stats" className="bg-bg py-16 md:py-24 relative z-20 border-t border-stroke">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12"
        >
          {RUDRA_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="border-t border-stroke pt-6 flex flex-col justify-between"
            >
              <span className="text-xs text-muted uppercase tracking-[0.25em] mb-4">
                0{idx + 1} · {stat.label}
              </span>
              <div className="text-5xl sm:text-6xl md:text-7xl font-display italic text-text-primary tabular-nums leading-none mb-4">
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {stat.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
