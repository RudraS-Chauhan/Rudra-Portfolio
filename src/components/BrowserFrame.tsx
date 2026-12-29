import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface BrowserFrameProps {
  src?: string;
  alt: string;
  urlLabel: string;
  todoFilename: string;
  aspectClass?: string;
  objectPositionClass?: string;
  objectFit?: 'cover' | 'contain';
  viewportBgClass?: string;
  onClick?: () => void;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  src,
  alt,
  urlLabel,
  todoFilename,
  aspectClass = 'aspect-[16/10]',
  objectPositionClass = 'object-top',
  objectFit = 'cover',
  viewportBgClass = 'bg-surface-subtle',
  onClick,
}) => {
  const [failed, setFailed] = useState(!src);

  const frameContent = (
    <div className="overflow-hidden rounded-lg border border-line bg-surface transition-colors duration-200 group-hover:border-ink-subtle/60">
      {/* Minimal browser top chrome */}
      <div className="flex items-center gap-3 border-b border-line bg-surface-subtle px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-subtle/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-subtle/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-subtle/30" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-ink-muted border border-line/70">
          {urlLabel}
        </div>
      </div>

      {/* Viewport */}
      <div className={`relative w-full overflow-hidden ${viewportBgClass} ${aspectClass}`}>
        {!failed && src ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full ${
              objectFit === 'contain' ? 'object-contain object-center' : `object-cover ${objectPositionClass}`
            } transition-transform duration-300 group-hover:scale-[1.015]`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
            <ImageOff className="h-5 w-5 text-ink-subtle" aria-hidden="true" />
            <p className="font-mono text-xs text-ink-muted">
              [TODO: Add screenshot]
            </p>
            <p className="max-w-sm break-all font-mono text-[11px] text-ink-subtle">
              {todoFilename}
            </p>
          </div>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Expand screenshot: ${alt}`}
        className="group block w-full text-left cursor-pointer"
      >
        {frameContent}
      </button>
    );
  }

  return <div className="group">{frameContent}</div>;
};
