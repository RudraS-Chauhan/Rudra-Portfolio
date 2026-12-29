import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GallerySlide } from '../data/portfolioData';
import { BrowserFrame } from './BrowserFrame';

interface ScreenshotGalleryProps {
  slides: GallerySlide[];
}

export const ScreenshotGallery: React.FC<ScreenshotGalleryProps> = ({ slides }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = slides[activeIndex] || slides[0];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, slides.length]);

  if (!current) return null;

  return (
    <div className="space-y-4">
      <BrowserFrame
        key={current.src}
        src={current.src}
        alt={current.alt}
        urlLabel={current.urlLabel}
        todoFilename={current.todoFilename}
        objectFit={current.objectFit}
        viewportBgClass={current.viewportBgClass}
        onClick={() => setLightboxOpen(true)}
      />

      {/* Controls & Caption */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted leading-relaxed">
          <span className="font-mono text-ink tabular-nums mr-2">
            {String(activeIndex + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')}
          </span>
          {current.caption}
        </p>

        <div className="flex items-center gap-2 shrink-0">
          {slides.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View screenshot ${idx + 1}: ${slide.caption}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className={`rounded-md border px-2.5 py-1 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                idx === activeIndex
                  ? 'border-accent bg-accent-soft text-accent'
                  : 'border-line bg-surface text-ink-muted hover:text-ink'
              }`}
            >
              0{idx + 1}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen preview"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition-colors hover:text-ink cursor-pointer"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Keyboard-accessible Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs text-ink-muted truncate">
                {current.urlLabel} — {current.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink hover:border-accent cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <BrowserFrame
              key={`lb-${current.src}`}
              src={current.src}
              alt={current.alt}
              urlLabel={current.urlLabel}
              todoFilename={current.todoFilename}
              objectFit={current.objectFit}
              viewportBgClass={current.viewportBgClass}
            />

            {slides.length > 1 && (
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-xs text-ink hover:border-accent cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </button>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {activeIndex + 1} / {slides.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-xs text-ink hover:border-accent cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
