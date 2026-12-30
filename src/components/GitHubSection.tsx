import React from 'react';
import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { PINNED_GITHUB_REPO, PROFILE } from '../data/portfolioData';
import { useGitHubData } from '../hooks/useGitHubData';
import { useCodolioData } from '../hooks/useCodolioData';
import { CodolioBreakdown } from './CodolioBreakdown';
import { FadeIn } from './FadeIn';

export const GitHubSection: React.FC = () => {
  const { status, stats, repos } = useGitHubData();
  const codolio = useCodolioData();

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="border-t border-line py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <p className="font-mono text-xs text-ink-muted mb-2">04 · Open Source &amp; Practice</p>
              <h2
                id="github-heading"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink"
              >
                GitHub &amp; Codolio
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-accent-hover whitespace-nowrap"
              >
                @{PROFILE.githubUsername}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.codolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-muted transition-colors hover:text-ink whitespace-nowrap"
              >
                Codolio
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-muted transition-colors hover:text-ink whitespace-nowrap"
              >
                LeetCode
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Live stats row (clean unboxed hairline grid) */}
          {(status === 'ready' || codolio.status === 'ready') && (
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] text-ink-subtle">
              <span className="live-dot" aria-hidden="true" />
              <span>
                Synced live from{' '}
                {[
                  status === 'ready' ? 'GitHub API' : null,
                  codolio.status === 'ready' ? 'Codolio' : null,
                ]
                  .filter(Boolean)
                  .join(' & ')}
              </span>
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-line divide-y sm:divide-y-0 sm:divide-x divide-line mb-10">
            <div className="py-5 sm:pr-6">
              <p className="font-mono text-xs text-ink-muted">Public repositories</p>
              <p className="mt-1.5 font-mono text-2xl font-medium text-ink tabular-nums">
                {status === 'loading'
                  ? '—'
                  : status === 'ready' && stats
                  ? stats.publicRepos
                  : 'See GitHub'}
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-mono text-xs text-ink-muted">GitHub followers</p>
              <p className="mt-1.5 font-mono text-2xl font-medium text-ink tabular-nums">
                {status === 'loading'
                  ? '—'
                  : status === 'ready' && stats
                  ? stats.followers
                  : 'See GitHub'}
              </p>
            </div>
            <div className="py-5 sm:pl-6">
              <p className="font-mono text-xs text-ink-muted">Problems solved (Codolio)</p>
              <p className="mt-1.5 font-mono text-2xl font-medium text-ink tabular-nums">
                {codolio.status === 'loading'
                  ? '—'
                  : codolio.status === 'ready' && codolio.summary
                  ? codolio.summary.totalSolved
                  : 'See Codolio'}
              </p>
            </div>
          </div>

          {/* Live sorted individual platform breakdown */}
          <CodolioBreakdown
            status={codolio.status}
            summary={codolio.summary}
            platforms={codolio.platforms}
            onRefresh={codolio.refresh}
          />

          {/* Pinned ShareShelf repository */}
          <div className="mb-8 rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent/60">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="font-mono text-xs text-accent">Pinned repository</span>
              <span className="font-mono text-xs text-ink-muted">
                {PINNED_GITHUB_REPO.language}
              </span>
            </div>
            <a
              href={PINNED_GITHUB_REPO.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-lg font-semibold text-ink hover:text-accent transition-colors"
            >
              {PINNED_GITHUB_REPO.name}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
              {PINNED_GITHUB_REPO.description}
            </p>
          </div>

          {/* Auto-fetched public repositories */}
          {status === 'loading' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" aria-label="Loading public repositories">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-lg border border-line bg-surface-subtle"
                />
              ))}
            </div>
          )}

          {status === 'ready' && repos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent/60"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-semibold text-ink group-hover:text-accent transition-colors truncate">
                        {repo.name}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ink-subtle group-hover:text-accent transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted line-clamp-2">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-[11px] text-ink-subtle tabular-nums">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      {repo.stargazersCount}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" aria-hidden="true" />
                      {repo.forksCount}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}

          {status === 'fallback' && (
            <div className="rounded-lg border border-line bg-surface p-5 text-sm text-ink-muted">
              Live GitHub statistics could not be loaded right now (offline or API rate limit reached). Visit{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
              >
                github.com/{PROFILE.githubUsername}
              </a>{' '}
              directly to browse all public repositories.
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
};
