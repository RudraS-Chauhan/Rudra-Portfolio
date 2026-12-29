import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Loader2, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
  honey: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const TOPICS = [
  'Internship opportunity',
  'Java backend role',
  'AI-tools / prototyping role',
  'Project collaboration',
  'General message',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    topic: TOPICS[0],
    message: '',
    honey: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusNote, setStatusNote] = useState<string>('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_RE.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio] ${values.topic} — ${values.name.trim() || 'New inquiry'}`
    );
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nTopic: ${values.topic}\n\n${values.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleChange =
    (field: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const nextValue = e.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (field in errors) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (status === 'error') {
        setStatus('idle');
        setStatusNote('');
      }
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silently ignore automated spam submissions
    if (values.honey) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');
    setStatusNote('');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          _subject: `[Portfolio] ${values.topic} — ${values.name.trim()}`,
          topic: values.topic,
          message: values.message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => null);
      const isOk =
        res.ok && (data?.success === 'true' || data?.success === true);

      if (isOk) {
        setStatus('success');
        setStatusNote(
          'Your message has been sent directly to my inbox. I will get back to you soon.'
        );
      } else {
        setStatus('error');
        setStatusNote(
          data?.message
            ? `Direct delivery could not complete (${data.message}). You can send it via your email app below.`
            : 'Direct delivery could not complete right now. You can send this exact message via your email app below.'
        );
      }
    } catch {
      setStatus('error');
      setStatusNote(
        'Could not reach the mail relay from your network. You can send this exact message via your email app below.'
      );
    }
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      topic: TOPICS[0],
      message: '',
      honey: '',
    });
    setErrors({});
    setStatus('idle');
    setStatusNote('');
  };

  const inputBase =
    'w-full rounded-md border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

  return (
    <div className="rounded-lg border border-line bg-surface p-6 sm:p-7">
      {status === 'success' ? (
        <div className="space-y-4 py-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
              Message sent
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {statusNote}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center rounded-md border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Honeypot field for spam protection */}
          <input
            type="text"
            name="_honey"
            value={values.honey}
            onChange={handleChange('honey')}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs text-ink-muted mb-1.5"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Your name"
                value={values.name}
                onChange={handleChange('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={`${inputBase} ${
                  errors.name ? 'border-red-500/80' : 'border-line'
                }`}
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs text-ink-muted mb-1.5"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                value={values.email}
                onChange={handleChange('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={`${inputBase} ${
                  errors.email ? 'border-red-500/80' : 'border-line'
                }`}
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-topic"
              className="block font-mono text-xs text-ink-muted mb-1.5"
            >
              Topic
            </label>
            <select
              id="contact-topic"
              name="topic"
              value={values.topic}
              onChange={handleChange('topic')}
              className={`${inputBase} border-line cursor-pointer`}
            >
              {TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-xs text-ink-muted mb-1.5"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              placeholder="Share role details, timeline, or what you'd like to discuss..."
              value={values.message}
              onChange={handleChange('message')}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={`${inputBase} resize-y ${
                errors.message ? 'border-red-500/80' : 'border-line'
              }`}
            />
            {errors.message && (
              <p
                id="contact-message-error"
                className="mt-1 text-xs text-red-600 dark:text-red-400"
              >
                {errors.message}
              </p>
            )}
          </div>

          {status === 'error' && statusNote && (
            <div
              role="status"
              className="rounded-md border border-line bg-surface-subtle p-3 text-xs leading-relaxed text-ink-muted space-y-2.5"
            >
              <p>{statusNote}</p>
              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-1 font-medium text-accent hover:text-accent-hover"
              >
                Open pre-filled email draft
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send message
                </>
              )}
            </button>

            <p className="font-mono text-[11px] text-ink-subtle">
              Sent to {PROFILE.email}
            </p>
          </div>
        </form>
      )}
    </div>
  );
};
