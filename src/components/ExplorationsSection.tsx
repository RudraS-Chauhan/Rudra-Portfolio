import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { EXPLORATIONS_ITEMS, ExplorationItem, RUDRA_PROFILE } from '../data/rudraData';

gsap.registerPlugin(ScrollTrigger);

interface ExplorationsSectionProps {
  onSelectExploration: (item: ExplorationItem) => void;
}

export const ExplorationsSection: React.FC<ExplorationsSectionProps> = ({
  onSelectExploration,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);

  const leftItems = EXPLORATIONS_ITEMS.filter((item) => item.column === 'left');
  const rightItems = EXPLORATIONS_ITEMS.filter((item) => item.column === 'right');

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: contentRef.current,
        pinSpacing: false,
      });

      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { y: 120 },
          {
            y: -160,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { y: 240 },
          {
            y: -260,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const githubUrl =
    RUDRA_PROFILE.socials.find((s) => s.name === 'GitHub')?.url ||
    'https://github.com/RudraS-Chauhan';

  return (
    <section
      id="explorations"
      ref={sectionRef}
      className="relative min-h-[300vh] bg-bg overflow-x-clip select-none"
    >
      {/* Layer 1: Pinned Center */}
      <div
        ref={contentRef}
        className="h-screen w-full flex flex-col items-center justify-center text-center px-6 relative z-10"
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-stroke" aria-hidden="true" />
          <span className="text-xs text-muted uppercase tracking-[0.3em]">
            Explorations
          </span>
          <span className="w-8 h-px bg-stroke" aria-hidden="true" />
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-7xl font-light tracking-tight text-text-primary mb-4">
          Visual <span className="font-display italic font-normal">playground</span>
        </h2>

        <p className="text-sm md:text-base text-muted max-w-md mb-8 leading-relaxed">
          Prototype interfaces, 3D bionic CAD assemblies, computer vision pipelines, and mathematical origami artifacts.
        </p>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative group inline-flex items-center rounded-full transition-transform duration-300 hover:scale-105"
        >
          <span
            aria-hidden="true"
            className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke group-hover:border-transparent bg-surface px-6 py-3 text-xs sm:text-sm text-text-primary transition-colors duration-300">
            <span>Explore GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </a>
      </div>

      {/* Layer 2: Parallax Columns */}
      <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center px-4 sm:px-8">
        <div className="w-full max-w-[1400px] mx-auto grid grid-cols-2 gap-6 sm:gap-12 md:gap-40 py-24">
          {/* Left Column */}
          <div
            ref={leftColRef}
            className="flex flex-col items-start gap-24 sm:gap-44 pt-20"
          >
            {leftItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectExploration(item)}
                className={`pointer-events-auto group relative w-full max-w-[320px] aspect-square rounded-2xl overflow-hidden bg-surface border border-stroke shadow-2xl transition-transform duration-500 hover:scale-[1.03] cursor-pointer ${item.rotation}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                  <span className="text-[11px] text-white/70">{item.discipline}</span>
                  <span className="text-sm font-medium text-white">{item.title}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Right Column */}
          <div
            ref={rightColRef}
            className="flex flex-col items-end gap-24 sm:gap-44 pt-56"
          >
            {rightItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectExploration(item)}
                className={`pointer-events-auto group relative w-full max-w-[320px] aspect-square rounded-2xl overflow-hidden bg-surface border border-stroke shadow-2xl transition-transform duration-500 hover:scale-[1.03] cursor-pointer ${item.rotation}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                  <span className="text-[11px] text-white/70">{item.discipline}</span>
                  <span className="text-sm font-medium text-white">{item.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
