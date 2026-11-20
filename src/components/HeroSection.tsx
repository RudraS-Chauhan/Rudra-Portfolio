import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HlsVideoBackground } from './HlsVideoBackground';
import { RUDRA_PROFILE } from '../data/rudraData';

interface HeroSectionProps {
  ready: boolean;
  onReachOutClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready, onReachOutClick }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % RUDRA_PROFILE.roles.length);
    }, 2000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!ready || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.name-reveal',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.blur-in',
        { opacity: 0, filter: 'blur(10px)', y: 20 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 1,
          stagger: 0.1,
          delay: 0.3,
          ease: 'power3.out',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollToWorks = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-bg select-none pt-24 pb-24"
    >
      {/* Background HLS Video + Dark Overlay + Bottom Fade */}
      <HlsVideoBackground src={RUDRA_PROFILE.hlsVideoUrl} overlayClassName="bg-black/20" />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent pointer-events-none z-[1]"
      />

      {/* Centered Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
        <p className="text-xs text-muted uppercase tracking-[0.3em] mb-8 blur-in">
          {RUDRA_PROFILE.eyebrow}
        </p>

        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6 name-reveal">
          {RUDRA_PROFILE.name}
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-muted mb-6 blur-in">
          A{' '}
          <span
            key={roleIndex}
            className="font-display italic text-text-primary animate-role-fade-in inline-block text-xl sm:text-2xl md:text-3xl px-0.5"
          >
            {RUDRA_PROFILE.roles[roleIndex]}
          </span>{' '}
          in {RUDRA_PROFILE.location}.
        </p>

        <p className="text-sm md:text-base text-muted max-w-md mx-auto mb-12 leading-relaxed blur-in">
          {RUDRA_PROFILE.description}
        </p>

        {/* CTA Buttons */}
        <div className="inline-flex flex-wrap items-center justify-center gap-4 blur-in">
          {/* See Works */}
          <button
            type="button"
            onClick={scrollToWorks}
            className="relative group rounded-full transition-transform duration-300 hover:scale-105 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 inline-flex items-center justify-center rounded-full text-sm px-7 py-3.5 font-medium bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary transition-colors duration-300 whitespace-nowrap">
              See Works
            </span>
          </button>

          {/* Reach out... */}
          <button
            type="button"
            onClick={onReachOutClick}
            className="relative group rounded-full transition-transform duration-300 hover:scale-105 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 inline-flex items-center justify-center rounded-full text-sm px-7 py-3.5 font-medium border-2 border-stroke group-hover:border-transparent bg-bg text-text-primary transition-colors duration-300 whitespace-nowrap">
              Reach out...
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 pointer-events-none">
        <span className="text-xs text-muted uppercase tracking-[0.2em]">SCROLL</span>
        <div className="w-px h-10 bg-stroke relative overflow-hidden">
          <div className="w-full h-1/2 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};
