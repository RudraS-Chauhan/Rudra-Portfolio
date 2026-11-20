import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { HlsVideo } from './HlsVideo';
import { HLS_VIDEO_SRC } from '../../data/portfolioData';

const MARQUEE_TEXT = 'BUILDING THE FUTURE • ';

const SOCIAL_LINKS = [
  { label: 'Twitter', href: 'https://twitter.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
  { label: 'GitHub', href: 'https://github.com' },
];

export const ContactFooter: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        xPercent: -50,
        duration: 40,
        ease: 'none',
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  const repeatedPhrase = Array.from({ length: 10 }, () => MARQUEE_TEXT).join('');

  return (
    <footer
      id="contact"
      className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden border-t border-stroke"
    >
      {/* Flipped HLS Background Video */}
      <HlsVideo src={HLS_VIDEO_SRC} flipped />

      {/* Heavier Overlay */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" aria-hidden="true" />

      {/* Top Gradient Blend */}
      <div
        className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* GSAP Marquee */}
      <div className="relative z-10 w-full overflow-hidden py-6 md:py-10 select-none">
        <div ref={marqueeRef} className="flex whitespace-nowrap w-max">
          <span className="text-5xl md:text-7xl lg:text-8xl font-display italic text-text-primary/90 tracking-tight pr-4">
            {repeatedPhrase}
          </span>
          <span
            aria-hidden="true"
            className="text-5xl md:text-7xl lg:text-8xl font-display italic text-text-primary/90 tracking-tight pr-4"
          >
            {repeatedPhrase}
          </span>
        </div>
      </div>

      {/* CTA Center */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 py-12 md:py-16 flex flex-col items-center text-center">
        <span className="text-xs text-muted uppercase tracking-[0.3em] mb-4">
          Get in touch
        </span>
        <h2 className="text-3xl md:text-5xl font-light text-text-primary mb-8">
          Let&apos;s build something <span className="font-display italic">enduring</span>
        </h2>

        <a
          href="mailto:hello@michaelsmith.com"
          className="relative group inline-flex items-center rounded-full hover:scale-105 transition-transform duration-300"
        >
          <span
            aria-hidden="true"
            className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          <span className="relative z-10 inline-flex items-center gap-3 rounded-full border border-stroke group-hover:border-transparent bg-surface px-7 py-3.5 text-sm md:text-base text-text-primary transition-colors duration-300 whitespace-nowrap">
            <span>hello@michaelsmith.com</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </a>
      </div>

      {/* Footer Bar */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Social Links */}
        <div className="flex items-center gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm text-muted hover:text-text-primary transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Availability Indicator */}
        <div className="flex items-center gap-2.5 text-xs md:text-sm text-text-primary/80">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Available for projects</span>
        </div>
      </div>
    </footer>
  );
};
