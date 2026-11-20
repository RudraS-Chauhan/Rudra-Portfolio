import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface NavbarProps {
  activeSection?: 'home' | 'work' | 'resume';
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredLogo, setHoveredLogo] = useState(false);
  const [currentSection, setCurrentSection] = useState<'home' | 'work' | 'resume'>(
    activeSection || 'home'
  );
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === '/work') {
      setCurrentSection('work');
    } else if (location.pathname === '/resume') {
      setCurrentSection('resume');
    } else {
      setCurrentSection('home');
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 100);

      if (location.pathname === '/') {
        const workEl = document.getElementById('work');
        if (workEl) {
          const rect = workEl.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 120) {
            setCurrentSection('work');
          } else if (y < 400) {
            setCurrentSection('home');
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavClick = (item: 'Home' | 'Work' | 'Resume') => {
    if (item === 'Home') {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (item === 'Work') {
      if (location.pathname === '/') {
        const el = document.getElementById('work');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          navigate('/work');
        }
      } else {
        navigate('/work');
      }
      return;
    }

    if (item === 'Resume') {
      navigate('/resume');
    }
  };

  const handleSayHi = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const contactEl = document.getElementById('contact');
        if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navItems: Array<{ label: 'Home' | 'Work' | 'Resume'; key: 'home' | 'work' | 'resume' }> = [
    { label: 'Home', key: 'home' },
    { label: 'Work', key: 'work' },
    { label: 'Resume', key: 'resume' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          isScrolled ? 'shadow-md shadow-black/10' : ''
        }`}
      >
        {/* 1. Logo Circle */}
        <button
          type="button"
          onClick={() => handleNavClick('Home')}
          onMouseEnter={() => setHoveredLogo(true)}
          onMouseLeave={() => setHoveredLogo(false)}
          aria-label="Michael Smith Home"
          className="relative w-9 h-9 rounded-full p-[1.5px] transition-transform duration-300 hover:scale-110 cursor-pointer shrink-0 overflow-hidden"
          style={{
            background: hoveredLogo
              ? 'linear-gradient(270deg, #89AACC 0%, #4E85BF 100%)'
              : 'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
          }}
        >
          <span className="w-full h-full rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[13px] text-text-primary leading-none">
              JA
            </span>
          </span>
        </button>

        {/* 2. Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" aria-hidden="true" />

        {/* 3. Nav Links */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {navItems.map((item) => {
            const isActive = currentSection === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavClick(item.label)}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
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
          onClick={handleSayHi}
          className="relative group inline-flex items-center justify-center rounded-full cursor-pointer shrink-0"
        >
          <span
            aria-hidden="true"
            className="absolute rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ inset: '-2px' }}
          />
          <span className="relative z-10 inline-flex items-center gap-1 text-xs sm:text-sm text-text-primary bg-surface rounded-full backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 whitespace-nowrap shrink-0">
            <span>Say hi</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </span>
        </button>
      </nav>
    </header>
  );
};
