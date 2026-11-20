import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { EXPLORATION_ITEMS, ExplorationItem } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Explorations: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const [lightboxItem, setLightboxItem] = useState<ExplorationItem | null>(null);

  const leftItems = EXPLORATION_ITEMS.filter((item) => item.column === 'left');
  const rightItems = EXPLORATION_ITEMS.filter((item) => item.column === 'right');

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const leftCol = leftColRef.current;
    const rightCol = rightColRef.current;

    if (!section || !content || !leftCol || !rightCol) return;

    const ctx = gsap.context(() => {
      // Layer 1: Pinned Center
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        pin: content,
        pinSpacing: false,
      });

      // Layer 2: Dual Column Parallax Motion
      gsap.fromTo(
        leftCol,
        { y: 120 },
        {
          y: -180,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        rightCol,
        { y: 260 },
        {
          y: -260,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      const idx = EXPLORATION_ITEMS.findIndex((i) => i.id === lightboxItem.id);
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxItem(EXPLORATION_ITEMS[(idx + 1) % EXPLORATION_ITEMS.length]);
      } else if (e.key === 'ArrowLeft') {
        setLightboxItem(
          EXPLORATION_ITEMS[(idx - 1 + EXPLORATION_ITEMS.length) % EXPLORATION_ITEMS.length]
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem]);

  return (
    <section
      id="explorations"
      ref={sectionRef}
      className="relative min-h-[300vh] bg-bg overflow-clip"
    >
      {/* Layer 1: Pinned Center */}
      <div
        ref={contentRef}
        className="h-screen w-full flex flex-col items-center justify-center text-center px-6 relative z-10 pointer-events-none"
      >
        <div className="max-w-lg mx-auto pointer-events-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-stroke" aria-hidden="true" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Explorations
            </span>
            <span className="w-8 h-px bg-stroke" aria-hidden="true" />
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-text-primary mb-4">
            Visual <span className="font-display italic">playground</span>
          </h2>

          <p className="text-sm md:text-base text-muted max-w-sm mx-auto mb-8 leading-relaxed">
            Ongoing visual studies, shader experiments, and sculptural compositions outside client
            commissions.
          </p>

          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group inline-flex items-center rounded-full cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke group-hover:border-transparent bg-bg px-6 py-3 text-sm text-text-primary transition-colors duration-300 whitespace-nowrap">
              <span>View on Dribbble</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>

      {/* Layer 2: Parallax Columns */}
      <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center px-4 sm:px-8">
        <div className="w-full max-w-[1400px] grid grid-cols-2 gap-12 md:gap-40 py-28">
          {/* Left Column */}
          <div ref={leftColRef} className="flex flex-col items-start gap-28 md:gap-48">
            {leftItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`pointer-events-auto group relative aspect-square w-full max-w-[320px] rounded-2xl overflow-hidden border border-stroke bg-surface shadow-2xl transition-transform duration-500 hover:scale-[1.03] hover:rotate-0 cursor-pointer ${item.rotation}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5 text-left">
                  <div>
                    <p className="text-sm font-display italic text-text-primary">{item.title}</p>
                    <p className="text-xs text-muted">{item.medium}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right Column */}
          <div ref={rightColRef} className="flex flex-col items-end gap-28 md:gap-48 pt-24 md:pt-40">
            {rightItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`pointer-events-auto group relative aspect-square w-full max-w-[320px] rounded-2xl overflow-hidden border border-stroke bg-surface shadow-2xl transition-transform duration-500 hover:scale-[1.03] hover:rotate-0 cursor-pointer ${item.rotation}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5 text-left">
                  <div>
                    <p className="text-sm font-display italic text-text-primary">{item.title}</p>
                    <p className="text-xs text-muted">{item.medium}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-surface border border-stroke rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-bg/80 border border-white/10 text-text-primary flex items-center justify-center hover:bg-bg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-square w-full bg-bg">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-6 flex items-center justify-between gap-4 border-t border-stroke">
                <div>
                  <h3 className="text-xl sm:text-2xl font-display italic text-text-primary">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-xs text-muted mt-0.5">{lightboxItem.medium}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = EXPLORATION_ITEMS.findIndex((i) => i.id === lightboxItem.id);
                      setLightboxItem(
                        EXPLORATION_ITEMS[
                          (idx - 1 + EXPLORATION_ITEMS.length) % EXPLORATION_ITEMS.length
                        ]
                      );
                    }}
                    aria-label="Previous study"
                    className="w-9 h-9 rounded-full border border-stroke bg-bg text-text-primary flex items-center justify-center hover:border-[#89AACC] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = EXPLORATION_ITEMS.findIndex((i) => i.id === lightboxItem.id);
                      setLightboxItem(EXPLORATION_ITEMS[(idx + 1) % EXPLORATION_ITEMS.length]);
                    }}
                    aria-label="Next study"
                    className="w-9 h-9 rounded-full border border-stroke bg-bg text-text-primary flex items-center justify-center hover:border-[#89AACC] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
