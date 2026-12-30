import React, { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { FadeIn } from './FadeIn';

const GROUP_CONTEXT: Record<string, string> = {
  Languages: 'Core languages across ShareShelf (Java 17, SQL), DSA practice tracked live on Codolio, and Python coursework.',
  'Backend & Data': 'Used in ShareShelf for MVC/DAO architecture, SELECT ... FOR UPDATE transactions, PBKDF2 hashing, and TiDB Cloud/MySQL.',
  'Tooling & Testing': 'Used to build, containerize, deploy, and validate ShareShelf (62 JUnit tests, 174 end-to-end checks on Render).',
  'AI Workflow': 'Applied to prompt, test, and deploy EventFit AI and AtlasCV with Google AI Studio.',
};

export const TechStack: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(SKILL_GROUPS[0].category);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-line py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <p className="font-mono text-xs text-ink-muted mb-2">03 · Skills</p>
              <h2
                id="skills-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink"
              >
                Technical stack
              </h2>
            </div>
            <p className="font-mono text-xs text-ink-subtle">
              Select a group to see where it was applied
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line">
            {SKILL_GROUPS.map((group, idx) => {
              const isActive = activeCategory === group.category;
              return (
                <button
                  key={group.category}
                  type="button"
                  onClick={() => setActiveCategory(group.category)}
                  onMouseEnter={() => setActiveCategory(group.category)}
                  aria-pressed={isActive}
                  className={`group relative flex flex-col text-left pt-7 pb-8 transition-colors cursor-pointer sm:pr-6 lg:px-6 lg:first:pl-0 lg:last:pr-0 border-b border-line ${
                    idx < SKILL_GROUPS.length - 1 ? 'lg:border-r lg:border-line' : ''
                  }`}
                >
                  {/* Subtle top hairline accent */}
                  <span
                    className={`pointer-events-none absolute top-[-1px] left-0 right-0 h-[2px] transition-opacity duration-200 bg-accent ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-baseline justify-between mb-4">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums transition-colors ${
                        isActive ? 'text-accent' : 'text-ink-subtle'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                      {group.items.length} items
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink mb-5">
                    {group.category}
                  </h3>

                  <ul className="space-y-2.5 w-full">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2.5 font-mono text-[14px] leading-snug tracking-[-0.015em] transition-colors ${
                          isActive
                            ? 'font-medium text-ink'
                            : 'font-normal text-ink-muted group-hover:text-ink'
                        }`}
                      >
                        <span
                          className={`h-1 w-1 rounded-full shrink-0 transition-colors ${
                            isActive ? 'bg-accent' : 'bg-ink-subtle/50'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          {/* Quiet live context line for the active group */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-ink-muted min-h-[2.25rem]">
            <span className="font-mono text-xs font-medium text-accent shrink-0">
              {activeCategory} →
            </span>
            <span className="leading-relaxed">
              {GROUP_CONTEXT[activeCategory]}
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
