import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Navbar } from '../components/portfolio/Navbar';
import { ContactFooter } from '../components/portfolio/ContactFooter';

const EXPERIENCE = [
  {
    period: '2022 — Present',
    role: 'Principal Creative Technologist & Founder',
    company: 'Atelier North · Chicago',
    description:
      'Leading interactive brand launches, WebGL flagships, and design engineering systems for automotive, architectural, and cultural institutions.',
  },
  {
    period: '2018 — 2022',
    role: 'Staff Design Engineer',
    company: 'Form & Signal Studio · San Francisco',
    description:
      'Architected design systems, micro-interaction libraries, and high-throughput editorial web platforms serving 4M+ monthly readers.',
  },
  {
    period: '2013 — 2018',
    role: 'Senior Frontend & Motion Developer',
    company: 'Monolith Digital · New York',
    description:
      'Built custom animation pipelines with GSAP and Canvas, partnering closely with creative directors on international product launches.',
  },
  {
    period: '2006 — 2013',
    role: 'Interactive Designer & Fullstack Engineer',
    company: 'Independent Practice · Chicago',
    description:
      'Designed and shipped bespoke web applications, visual identities, and interactive monographs for independent studios and founders.',
  },
];

const CAPABILITIES = [
  {
    title: 'Design Engineering',
    items: ['React & TypeScript', 'Tailwind CSS Systems', 'Accessibility & WCAG', 'Design Tokens'],
  },
  {
    title: 'Motion & Graphics',
    items: ['GSAP ScrollTrigger', 'Framer Motion', 'WebGL & GLSL Shaders', 'HLS Streaming'],
  },
  {
    title: 'Creative Direction',
    items: ['Art Direction', 'Editorial Typography', 'Brand Identity', 'Interactive Prototyping'],
  },
];

export const Resume: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
      className="min-h-screen bg-bg text-text-primary"
    >
      <Navbar activeSection="resume" />

      <main className="pt-32 pb-20 max-w-[1000px] mx-auto px-6 md:px-10 lg:px-16">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs text-muted hover:text-text-primary uppercase tracking-[0.2em] mb-10 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to overview</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-stroke mb-14">
          <div>
            <span className="text-xs text-muted uppercase tracking-[0.3em] block mb-4">
              Curriculum Vitae
            </span>
            <h1 className="text-5xl md:text-7xl font-display italic text-text-primary leading-none">
              Michael Smith
            </h1>
            <p className="text-sm md:text-base text-muted mt-4 max-w-lg">
              Creative technologist, fullstack builder, and scholar based in Chicago. Twenty years
              shaping digital products at the intersection of craft and engineering.
            </p>
          </div>

          <a
            href="mailto:hello@michaelsmith.com?subject=Resume%20Request"
            className="relative group inline-flex items-center rounded-full shrink-0"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke group-hover:border-transparent bg-surface px-6 py-3 text-sm text-text-primary whitespace-nowrap">
              <span>Request PDF</span>
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>
        </div>

        {/* Experience List */}
        <section className="mb-16">
          <h2 className="text-xs text-muted uppercase tracking-[0.3em] mb-8">
            Experience
          </h2>
          <div className="divide-y divide-stroke">
            {EXPERIENCE.map((item) => (
              <div
                key={item.period}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6"
              >
                <div className="md:col-span-3 text-xs sm:text-sm text-muted tabular-nums">
                  {item.period}
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-lg sm:text-xl font-medium text-text-primary">
                    {item.role}
                  </h3>
                  <p className="text-sm font-display italic text-[#89AACC] mt-0.5 mb-2">
                    {item.company}
                  </p>
                  <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section>
          <h2 className="text-xs text-muted uppercase tracking-[0.3em] mb-8">
            Disciplines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="p-6 rounded-3xl bg-surface/50 border border-stroke"
              >
                <h3 className="text-xl font-display italic text-text-primary mb-4">
                  {cap.title}
                </h3>
                <ul className="space-y-2 text-sm text-muted">
                  {cap.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <ContactFooter />
    </motion.div>
  );
};

export default Resume;
