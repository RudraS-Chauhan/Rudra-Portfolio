import React, { useEffect, useState } from 'react';

const formatIstTime = () =>
  new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());

export const LiveClock: React.FC = () => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    setTime(formatIstTime());
    const id = window.setInterval(() => {
      setTime(formatIstTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span
      className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted tabular-nums"
      aria-label={`Current local time in Greater Noida: ${time} IST`}
    >
      <span className="live-dot" aria-hidden="true" />
      <span>{time} IST</span>
    </span>
  );
};
