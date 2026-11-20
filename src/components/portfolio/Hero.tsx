import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HlsVideo } from './HlsVideo';
import { HLS_VIDEO_SRC } from '../../data/portfolioData';

interface HeroProps {
  isReady: boolean;
  onSeeWorks: () => void;
  onReachOut: () => void;
}

const ROLES = ['Creative', 'Fullstack', 'Founder', 'Scholar'];

export const Hero: React.FC<HeroProps> = ({ isReady, onSeeWorks, onReachOut }) => {
  const heroRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Cycle roles every 2s
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // GSAP Entrance animation when loading finishes
  useEffect(() => {
    if (!isReady || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.name-reveal',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
      ).fromTo(
        '.blur-in',
        { opacity: 0, filter: 'blur(10px)', y: 20 },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1, stagger: 0.1 },
        0.3
      );
    }, heroRef);

    return () => ctx.revert();
  }, [isReady]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-bg px-6"
    >
      {/* HLS Background Video */}
      <HlsVideo src={HLS_VIDEO_SRC} />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" aria-hidden="true" />

      {/* Bottom Fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Centered Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto pt-12">
        <span className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-8">
          COLLECTION &apos;26
        </span>

        <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6">
          Michael Smith
        </h1>

        <p className="blur-in text-lg md:text-2xl text-muted mb-5">
          A{' '}
          <span
            key={roleIndex}
            className="font-display italic text-text-primary animate-role-fade-in inline-block min-w-[4.5ch]"
          >
            {ROLES[roleIndex]}
          </span>{' '}
          lives in Chicago.
        </p>

        <p className="blur-in text-sm md:text-base text-muted max-w-md mb-12 leading-relaxed">
          Designing seamless digital interactions by focusing on the unique nuances which bring
          systems to life.
        </p>

        {/* CTA Buttons */}
        <div className="blur-in inline-flex flex-wrap items-center justify-center gap-4">
          {/* See Works: Solid Button with Gradient Ring on Hover */}
          <button
            type="button"
            onClick={onSeeWorks}
            className="relative group rounded-full hover:scale-105 transition-transform duration-300 cursor-pointer shrink-0"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 block rounded-full text-sm px-7 py-3.5 bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary transition-colors duration-300 font-medium whitespace-nowrap">
              See Works
            </span>
          </button>

          {/* Reach out...: Outlined Button with Gradient Ring on Hover */}
          <button
            type="button"
            onClick={onReachOut}
            className="relative group rounded-full hover:scale-105 transition-transform duration-300 cursor-pointer shrink-0"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 block rounded-full text-sm px-7 py-3.5 border-2 border-stroke group-hover:border-transparent bg-bg text-text-primary transition-colors duration-300 font-medium whitespace-nowrap">
              Reach out...
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="blur-in absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 pointer-events-none">
        <span className="text-xs text-muted uppercase tracking-[0.2em]">SCROLL</span>
        <div className="w-px h-10 bg-stroke relative overflow-hidden">
          <div className="w-full h-1/2 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};
