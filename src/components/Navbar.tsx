import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { RUDRA_PROFILE } from '../data/rudraData';

interface NavbarProps {
  onSayHiClick: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Work', path: '/work' },
  { label: 'Resume', path: '/resume' },
];

export const Navbar: React.FC<NavbarProps> = ({ onSayHiClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (path: string) => {
    if (path === '/' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigate(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          scrolled ? 'shadow-md shadow-black/10' : ''
        }`}
      >
        {/* 1. Monogram Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('/')}
          aria-label="Rudra Singh Chauhan Home"
          className="group relative w-9 h-9 rounded-full p-[1.5px] transition-transform duration-300 hover:scale-110 shrink-0 cursor-pointer"
        >
          <span className="absolute inset-0 rounded-full accent-gradient transition-opacity duration-300 group-hover:opacity-0" />
          <span className="absolute inset-0 rounded-full accent-gradient-reverse opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative w-full h-full rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[13px] text-text-primary leading-none">
              {RUDRA_PROFILE.monogram}
            </span>
          </span>
        </button>

        {/* 2. Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" aria-hidden="true" />

        {/* 3. Nav Links */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.path)}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-text-primary bg-stroke/50'
                    : 'text-muted hover:text-text-primary hover:bg-stroke/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* 4. Divider */}
        <span className="w-px h-5 bg-stroke mx-1" aria-hidden="true" />

        {/* 5. Say hi button */}
        <button
          type="button"
          onClick={onSayHiClick}
          className="relative group inline-flex items-center rounded-full shrink-0 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          <span className="relative z-10 inline-flex items-center gap-1.5 text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 bg-surface backdrop-blur-md text-text-primary whitespace-nowrap">
            <span>Say hi</span>
            <span aria-hidden="true" className="text-xs leading-none">
              ↗
            </span>
          </span>
        </button>
      </nav>
    </header>
  );
};
