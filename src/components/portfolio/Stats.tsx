import React from 'react';
import { motion } from 'framer-motion';
import { STATS_DATA } from '../../data/portfolioData';

export const Stats: React.FC = () => {
  return (
    <section id="stats" className="bg-bg py-16 md:py-24 border-t border-stroke">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {STATS_DATA.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: '-80px' }}
              className="p-8 rounded-3xl bg-surface/50 border border-stroke flex flex-col justify-between"
            >
              <div>
                <div className="text-5xl md:text-6xl lg:text-7xl font-display italic text-text-primary tabular-nums leading-none mb-4">
                  {stat.value}
                </div>
                <h3 className="text-base md:text-lg font-medium text-text-primary mb-2">
                  {stat.label}
                </h3>
              </div>
              <p className="text-xs md:text-sm text-muted leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
