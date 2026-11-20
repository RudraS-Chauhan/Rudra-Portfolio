import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';

interface HlsVideoBackgroundProps {
  src: string;
  flipped?: boolean;
  overlayClassName?: string;
}

export const HlsVideoBackground: React.FC<HlsVideoBackgroundProps> = ({
  src,
  flipped = false,
  overlayClassName = 'bg-black/20',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {
          // Ignore autoplay restriction if browser blocks un-interacted media
        });
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(() => {
          // Ignore autoplay block
        });
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src]);

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${
        flipped ? 'scale-y-[-1]' : ''
      }`}
    >
      {/* Subtle ambient fallback backdrop in case HLS stream is loading */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(78, 133, 191, 0.16) 0%, rgba(10, 10, 10, 0.96) 72%)',
        }}
      />
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2"
      />
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
};
