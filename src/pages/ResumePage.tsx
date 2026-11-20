import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Copy, Download, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RESUME_DATA, RUDRA_PROFILE } from '../data/rudraData';
import { ContactFooterSection } from '../components/ContactFooterSection';

interface ResumePageProps {
  onOpenContact: () => void;
}

export const ResumePage: React.FC<ResumePageProps> = ({ onOpenContact }) => {
  const [copied, setCopied] = useState(false);

  const plainResumeText = `
${RUDRA_PROFILE.name.toUpperCase()}
${RESUME_DATA.headline}
${RUDRA_PROFILE.fullLocation} | ${RUDRA_PROFILE.phone} | ${RUDRA_PROFILE.email}

SUMMARY
${RESUME_DATA.summary}

EXPERIENCE
${RESUME_DATA.experience
  .map(
    (exp) => `${exp.role} (${exp.period})\n${exp.points.map((p) => `- ${p}`).join('\n')}`
  )
  .join('\n\n')}

EDUCATION
${RESUME_DATA.education
  .map((ed) => `${ed.degree} — ${ed.institution} (${ed.period})`)
  .join('\n')}

CERTIFICATIONS
${RESUME_DATA.certifications.map((c) => `- ${c}`).join('\n')}
  `.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(plainResumeText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const el = document.createElement('a');
    const file = new Blob([plainResumeText], { type: 'text/plain' });
    el.href = URL.createObjectURL(file);
    el.download = 'Rudra_Singh_Chauhan_Resume.txt';
    document.body.appendChild(el);
    el.click();
    document.body.removeChild(el);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="bg-bg text-text-primary min-h-screen pt-28 md:pt-36"
    >
      <div className="max-w-[960px] mx-auto px-6 md:px-10 pb-24">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-muted hover:text-text-primary transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to overview</span>
        </Link>

        {/* Header */}
        <div className="border-b border-stroke pb-10 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs text-muted uppercase tracking-[0.3em] block mb-3">
              Curriculum Vitae
            </span>
            <h1 className="text-4xl sm:text-6xl font-display italic text-text-primary leading-none mb-3">
              {RUDRA_PROFILE.name}
            </h1>
            <p className="text-sm sm:text-base text-muted">{RESUME_DATA.headline}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted mt-3">
              <span>{RUDRA_PROFILE.fullLocation}</span>
              <span aria-hidden="true">·</span>
              <span>{RUDRA_PROFILE.phone}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${RUDRA_PROFILE.email}`}
                className="text-text-primary hover:underline"
              >
                {RUDRA_PROFILE.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stroke bg-surface text-xs text-text-primary hover:border-[#89AACC] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stroke bg-surface text-xs text-text-primary hover:border-[#89AACC] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-text-primary text-bg text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download TXT</span>
            </button>
          </div>
        </div>

        {/* Summary */}
        <section className="mb-14">
          <h2 className="text-xs text-muted uppercase tracking-[0.25em] mb-4">
            Profile Summary
          </h2>
          <p className="text-sm sm:text-base text-text-primary/85 leading-relaxed">
            {RESUME_DATA.summary}
          </p>
        </section>

        {/* Experience */}
        <section className="mb-14">
          <h2 className="text-xs text-muted uppercase tracking-[0.25em] mb-6">
            Experience &amp; Leadership
          </h2>
          <div className="space-y-8">
            {RESUME_DATA.experience.map((exp) => (
              <div key={exp.role} className="border-t border-stroke pt-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
                  <h3 className="text-lg sm:text-xl font-normal text-text-primary">
                    {exp.role}
                  </h3>
                  <span className="text-xs text-muted tabular-nums">{exp.period}</span>
                </div>
                <ul className="space-y-2 text-sm text-muted">
                  {exp.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-[#89AACC] mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-stroke pt-10">
          <section>
            <h2 className="text-xs text-muted uppercase tracking-[0.25em] mb-5">
              Education
            </h2>
            <div className="space-y-5">
              {RESUME_DATA.education.map((edu) => (
                <div key={edu.degree}>
                  <h3 className="text-base font-medium text-text-primary">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-muted mt-0.5">{edu.institution}</p>
                  <div className="flex items-center gap-2 text-xs text-muted/80 mt-1">
                    <span>{edu.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{edu.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs text-muted uppercase tracking-[0.25em] mb-5">
              Certifications
            </h2>
            <ul className="space-y-3 text-sm text-text-primary/85">
              {RESUME_DATA.certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-2.5">
                  <span className="w-1 h-1 rounded-full bg-[#89AACC] mt-2 shrink-0" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <ContactFooterSection onOpenContactModal={onOpenContact} />
    </motion.main>
  );
};
