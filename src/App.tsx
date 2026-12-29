import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
} from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { BrowserFrame } from './components/BrowserFrame';
import { ScreenshotGallery } from './components/ScreenshotGallery';
import { GitHubSection } from './components/GitHubSection';
import { LiveClock } from './components/LiveClock';
import { TechStack } from './components/TechStack';
import { ContactForm } from './components/ContactForm';
import { FadeIn } from './components/FadeIn';
import {
  CERTIFICATIONS,
  EXPERIENCE,
  OTHER_PROJECTS,
  PROFILE,
  SHARESHELF_CASE_STUDY,
} from './data/portfolioData';

const PortfolioContent: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: no alert popup
    }
  };

  return (
    <div id="top" className="relative min-h-screen bg-canvas text-ink">
      {/* Subtle CSS-only animated gradient and faint hairline grid */}
      <div className="editorial-backdrop" aria-hidden="true">
        <div className="editorial-glow" />
        <div className="editorial-grid" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />

        <main className="flex-1">
          {/* 1. Hero */}
          <section
            aria-labelledby="hero-heading"
            className="mx-auto max-w-5xl px-6 pt-20 pb-20 md:pt-28 md:pb-24"
          >
            <FadeIn>
              <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-ink-muted">
                <span>{PROFILE.location}</span>
                <span className="text-ink-subtle" aria-hidden="true">
                  ·
                </span>
                <span>Galgotias University &rsquo;29</span>
                <span className="text-ink-subtle" aria-hidden="true">
                  ·
                </span>
                <LiveClock />
              </div>

              <h1
                id="hero-heading"
                className="max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl leading-[1.08] [text-wrap:balance]"
              >
                {PROFILE.name}
              </h1>

              <p className="mt-3 text-xl font-medium tracking-tight text-accent sm:text-2xl">
                {PROFILE.headline}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {PROFILE.valueStatement}
              </p>

              <p className="mt-3 max-w-2xl text-sm text-ink-subtle">
                {PROFILE.availability}
              </p>

              {/* Primary Hero Actions: Resume (PDF), GitHub, LinkedIn, Email */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover whitespace-nowrap"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Resume (PDF)
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent whitespace-nowrap"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent whitespace-nowrap"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent whitespace-nowrap"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email
                </a>
              </div>
            </FadeIn>
          </section>

          {/* 2. Flagship Project: ShareShelf Case Study */}
          <section
            id="shareshelf"
            aria-labelledby="shareshelf-heading"
            className="border-t border-line py-20 md:py-24"
          >
            <div className="mx-auto max-w-5xl px-6">
              <FadeIn>
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
                  <div>
                    <p className="font-mono text-xs text-ink-muted mb-2">
                      01 · Flagship Project · {SHARESHELF_CASE_STUDY.period}
                    </p>
                    <h2
                      id="shareshelf-heading"
                      className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
                    >
                      {SHARESHELF_CASE_STUDY.title}
                    </h2>
                    <p className="mt-1.5 text-base text-ink-muted">
                      {SHARESHELF_CASE_STUDY.subtitle} — {SHARESHELF_CASE_STUDY.role}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href={SHARESHELF_CASE_STUDY.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover whitespace-nowrap"
                    >
                      Live App
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={SHARESHELF_CASE_STUDY.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent whitespace-nowrap"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Screenshot Gallery in browser-style frame */}
                <div className="mb-12">
                  <ScreenshotGallery slides={SHARESHELF_CASE_STUDY.gallery} />
                </div>

                {/* Structured Case Study Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 border-t border-line pt-10">
                  <div>
                    <h3 className="font-mono text-xs text-ink-subtle mb-2">Problem</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {SHARESHELF_CASE_STUDY.problem}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs text-ink-subtle mb-2">Architecture</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {SHARESHELF_CASE_STUDY.architecture}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs text-ink-subtle mb-2">Key Features</h3>
                    <ul className="space-y-1.5 text-sm leading-relaxed text-ink-muted">
                      {SHARESHELF_CASE_STUDY.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs text-ink-subtle mb-2">Testing &amp; Stack</h3>
                    <p className="text-sm leading-relaxed text-ink-muted mb-4">
                      {SHARESHELF_CASE_STUDY.testing.summary}
                    </p>
                    <p className="font-mono text-xs leading-relaxed text-ink">
                      {SHARESHELF_CASE_STUDY.stack.join(' · ')}
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </section>

          {/* 3. Other Projects */}
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="border-t border-line py-20 md:py-24"
          >
            <div className="mx-auto max-w-5xl px-6">
              <FadeIn>
                <p className="font-mono text-xs text-ink-muted mb-2">02 · Other Projects</p>
                <h2
                  id="projects-heading"
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-3"
                >
                  AI-assisted builds &amp; coursework
                </h2>
                <p className="max-w-2xl text-sm text-ink-muted mb-12">
                  Labelled honestly by how each project was built. EventFit AI and AtlasCV were developed with Google AI Studio (AI-assisted).
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {OTHER_PROJECTS.map((project) => (
                    <article
                      key={project.id}
                      className="flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-4">
                        <BrowserFrame
                          src={project.image}
                          alt={project.imageAlt}
                          urlLabel={project.urlLabel}
                          todoFilename={project.todoFilename}
                          aspectClass="aspect-[4/3]"
                          objectPositionClass={project.objectPositionClass}
                        />

                        <div>
                          <p className="font-mono text-[11px] text-accent mb-1">
                            {project.label}
                          </p>
                          <h3 className="text-lg font-semibold tracking-tight text-ink">
                            {project.title}
                          </h3>
                          <p className="text-xs text-ink-subtle mb-2.5">
                            {project.subtitle}
                          </p>
                          <p className="text-sm leading-relaxed text-ink-muted">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 border-t border-line pt-4">
                        <p className="font-mono text-[11px] text-ink-subtle">
                          {project.stack.join(' · ')}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm">
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-accent-hover"
                            >
                              Live app
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="font-mono text-xs text-ink-subtle">
                              Hardware prototype
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </FadeIn>
            </div>
          </section>

          {/* 4. Skills */}
          <TechStack />

          {/* 5. GitHub Section */}
          <GitHubSection />

          {/* 6. Experience */}
          <section
            id="experience"
            aria-labelledby="experience-heading"
            className="border-t border-line py-20 md:py-24"
          >
            <div className="mx-auto max-w-5xl px-6">
              <FadeIn>
                <p className="font-mono text-xs text-ink-muted mb-2">05 · Experience</p>
                <h2
                  id="experience-heading"
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-10"
                >
                  Leadership &amp; teaching
                </h2>

                <div className="divide-y divide-line border-y border-line">
                  {EXPERIENCE.map((item) => (
                    <div
                      key={item.role}
                      className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-7"
                    >
                      <div className="md:col-span-4">
                        <p className="font-mono text-xs text-ink-muted tabular-nums">
                          {item.period}
                        </p>
                        <p className="mt-1 text-xs text-ink-subtle">{item.meta}</p>
                      </div>
                      <div className="md:col-span-8">
                        <h3 className="text-base font-semibold text-ink">
                          {item.role}
                        </h3>
                        <p className="text-sm text-ink-subtle mb-3">
                          {item.organization}
                        </p>
                        <ul className="space-y-1.5 text-sm leading-relaxed text-ink-muted">
                          {item.summary.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </section>

          {/* 7. Certifications */}
          <section
            id="certifications"
            aria-labelledby="certifications-heading"
            className="border-t border-line py-20 md:py-24"
          >
            <div className="mx-auto max-w-5xl px-6">
              <FadeIn>
                <p className="font-mono text-xs text-ink-muted mb-2">06 · Certifications</p>
                <h2
                  id="certifications-heading"
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-8"
                >
                  Job simulations
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="rounded-lg border border-line bg-surface p-6"
                    >
                      <p className="font-mono text-xs text-ink-subtle mb-2 tabular-nums">
                        {cert.issuer} · {cert.year}
                      </p>
                      <h3 className="text-base font-semibold text-ink">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted">{cert.note}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </section>

          {/* 8. Contact */}
          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="border-t border-line py-20 md:py-24"
          >
            <div className="mx-auto max-w-5xl px-6">
              <FadeIn>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  <div className="lg:col-span-5">
                    <p className="font-mono text-xs text-ink-muted mb-2">07 · Contact</p>
                    <h2
                      id="contact-heading"
                      className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink [text-wrap:balance]"
                    >
                      Open to paid Java backend and AI-tools internships.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      Available 20–30 hours per week, remote or in Delhi-NCR. Send a message using the form or reach out directly by email.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3.5 py-2 text-xs sm:text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent whitespace-nowrap"
                      >
                        <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                        {PROFILE.email}
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3.5 py-2 text-xs sm:text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer whitespace-nowrap"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy email
                          </>
                        )}
                      </button>

                      <a
                        href={PROFILE.resumePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3.5 py-2 text-xs sm:text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent whitespace-nowrap"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        Resume (PDF)
                      </a>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-sm text-ink-muted">
                      <span className="font-mono text-xs tabular-nums">{PROFILE.phone}</span>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-ink transition-colors"
                      >
                        GitHub
                      </a>
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-ink transition-colors"
                      >
                        LinkedIn
                      </a>
                      <a
                        href={PROFILE.leetcodeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-ink transition-colors"
                      >
                        LeetCode
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <ContactForm />
                  </div>
                </div>
              </FadeIn>
            </div>
          </section>
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-line py-8">
          <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span className="font-mono">
              Built with React · Vite · Tailwind CSS · TypeScript
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioContent />
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
