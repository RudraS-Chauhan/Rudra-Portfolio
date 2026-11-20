import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { HlsVideoBackground } from './HlsVideoBackground';
import { RUDRA_PROFILE } from '../data/rudraData';

interface ContactFooterSectionProps {
  onOpenContactModal: () => void;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  onOpenContactModal,
}) => {
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: 'none',
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  const marqueeItems = Array.from({ length: 10 }, (_, i) => i);

  return (
    <footer
      id="contact"
      className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden border-t border-stroke select-none"
    >
      {/* Flipped Background HLS Video + Heavier Overlay */}
      <HlsVideoBackground
        src={RUDRA_PROFILE.hlsVideoUrl}
        flipped={true}
        overlayClassName="bg-black/60"
      />

      {/* GSAP Marquee */}
      <div className="relative z-10 w-full overflow-hidden py-8 md:py-12 border-y border-white/10">
        <div ref={marqueeRef} className="flex w-max whitespace-nowrap will-change-transform">
          {[0, 1].map((groupIdx) => (
            <div key={groupIdx} className="flex items-center shrink-0">
              {marqueeItems.map((idx) => (
                <span
                  key={`${groupIdx}-${idx}`}
                  className="text-4xl sm:text-6xl md:text-7xl font-display italic text-text-primary/85 tracking-tight px-4"
                >
                  BUILDING THE FUTURE <span className="text-[#89AACC]">•</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Centered Email CTA */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24 flex flex-col items-center text-center">
        <span className="text-xs text-muted uppercase tracking-[0.3em] mb-4">
          Get in touch
        </span>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-text-primary mb-8 max-w-2xl">
          Have an ambitious system in mind?{' '}
          <span className="font-display italic font-normal">Let&apos;s build it.</span>
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${RUDRA_PROFILE.email}`}
            className="relative group inline-flex items-center rounded-full transition-transform duration-300 hover:scale-105"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke group-hover:border-transparent bg-surface px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm md:text-base text-text-primary transition-colors duration-300">
              <span>{RUDRA_PROFILE.email}</span>
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>

          <button
            type="button"
            onClick={onOpenContactModal}
            className="rounded-full border border-white/15 bg-bg/80 backdrop-blur-md px-6 py-3.5 sm:py-4 text-xs sm:text-sm text-muted hover:text-text-primary hover:border-white/30 transition-colors cursor-pointer"
          >
            Send project brief
          </button>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div className="flex flex-wrap items-center justify-center gap-5">
          {RUDRA_PROFILE.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target={social.name === 'Email' ? undefined : '_blank'}
              rel={social.name === 'Email' ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-1 hover:text-text-primary transition-colors"
            >
              <span>{social.name}</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 text-text-primary/80">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>{RUDRA_PROFILE.availability}</span>
          <span aria-hidden="true" className="text-muted">
            ·
          </span>
          <span className="text-muted">
            © {new Date().getFullYear()} {RUDRA_PROFILE.name}
          </span>
        </div>
      </div>
    </footer>
  );
};
