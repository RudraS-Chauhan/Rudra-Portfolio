import React, { useMemo, useState } from 'react';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { CodolioPlatformStats, CodolioSummary } from '../hooks/useCodolioData';

type SortMode = 'solved' | 'rating' | 'name';

interface CodolioBreakdownProps {
  status: 'loading' | 'ready' | 'fallback';
  summary: CodolioSummary | null;
  platforms: CodolioPlatformStats[];
  onRefresh: () => void;
}

export const CodolioBreakdown: React.FC<CodolioBreakdownProps> = ({
  status,
  summary,
  platforms,
  onRefresh,
}) => {
  const [sortBy, setSortBy] = useState<SortMode>('solved');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');

  const sortedPlatforms = useMemo(() => {
    const filtered =
      selectedPlatform === 'all'
        ? platforms
        : platforms.filter((p) => p.platform === selectedPlatform);

    return [...filtered].sort((a, b) => {
      if (sortBy === 'rating') {
        const ra = a.currentRating ?? -1;
        const rb = b.currentRating ?? -1;
        if (rb !== ra) return rb - ra;
        return b.solved - a.solved;
      }
      if (sortBy === 'name') {
        return a.label.localeCompare(b.label);
      }
      if (b.solved !== a.solved) return b.solved - a.solved;
      return a.label.localeCompare(b.label);
    });
  }, [platforms, selectedPlatform, sortBy]);

  const maxSolved = useMemo(
    () => Math.max(1, ...platforms.map((p) => p.solved)),
    [platforms]
  );

  return (
    <div className="mb-10">
      {/* Header row with live status, sort selector, and refresh */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-base font-semibold tracking-tight text-ink">
            Problems solved by platform
          </h3>
          {status === 'ready' && summary && (
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-ink-subtle tabular-nums">
              <span className="live-dot" aria-hidden="true" />
              <span>Synced via Codolio · {summary.lastSyncedAt}</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {status === 'ready' && platforms.length > 1 && (
            <div
              className="inline-flex items-center gap-1 rounded-md border border-line bg-surface p-0.5 font-mono text-[11px]"
              role="group"
              aria-label="Sort platforms"
            >
              {(
                [
                  { id: 'solved', label: 'Most solved' },
                  { id: 'rating', label: 'Rating' },
                  { id: 'name', label: 'A–Z' },
                ] as { id: SortMode; label: string }[]
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSortBy(option.id)}
                  aria-pressed={sortBy === option.id}
                  className={`rounded px-2 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                    sortBy === option.id
                      ? 'bg-accent-soft text-accent font-medium'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onRefresh}
            disabled={status === 'loading'}
            aria-label="Refresh Codolio statistics"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw
              className={`h-3 w-3 ${status === 'loading' ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            Sync
          </button>

          <a
            href={PROFILE.codolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-accent transition-colors hover:text-accent-hover whitespace-nowrap"
          >
            Codolio
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Individual platform filter tabs */}
      {status === 'ready' && platforms.length > 1 && (
        <div
          className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line pb-2.5 font-mono text-xs"
          role="tablist"
          aria-label="Filter by coding platform"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedPlatform === 'all'}
            onClick={() => setSelectedPlatform('all')}
            className={`cursor-pointer transition-colors pb-0.5 border-b-2 ${
              selectedPlatform === 'all'
                ? 'border-accent text-ink font-medium'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            All ({summary?.totalSolved ?? 0})
          </button>
          {platforms
            .slice()
            .sort((a, b) => b.solved - a.solved)
            .map((p) => (
              <button
                key={p.platform}
                type="button"
                role="tab"
                aria-selected={selectedPlatform === p.platform}
                onClick={() => setSelectedPlatform(p.platform)}
                className={`cursor-pointer transition-colors pb-0.5 border-b-2 tabular-nums ${
                  selectedPlatform === p.platform
                    ? 'border-accent text-ink font-medium'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {p.label} ({p.solved})
              </button>
            ))}
        </div>
      )}

      {/* Loading skeleton */}
      {status === 'loading' && (
        <div className="divide-y divide-line rounded-lg border border-line bg-surface">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-16 animate-pulse px-5 py-4" />
          ))}
        </div>
      )}

      {/* Sorted platform rows */}
      {status === 'ready' && sortedPlatforms.length > 0 && (
        <div className="divide-y divide-line rounded-lg border border-line bg-surface">
          {sortedPlatforms.map((item) => {
            const sharePct =
              summary && summary.totalSolved > 0
                ? Math.round((item.solved / summary.totalSolved) * 100)
                : 0;
            const barWidth =
              item.solved > 0 ? Math.max(4, Math.round((item.solved / maxSolved) * 100)) : 0;

            return (
              <div
                key={item.platform}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between transition-colors hover:bg-surface-subtle/50"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <a
                      href={item.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-display text-sm font-semibold text-ink hover:text-accent transition-colors"
                    >
                      {item.label}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-ink-subtle group-hover:text-accent transition-colors"
                        aria-hidden="true"
                      />
                    </a>
                    {item.handle && (
                      <span className="font-mono text-[11px] text-ink-subtle truncate">
                        @{item.handle}
                      </span>
                    )}
                    {item.currentRating !== null && (
                      <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                        Rating {item.currentRating}
                        {item.maxRating !== null && item.maxRating > item.currentRating
                          ? ` (max ${item.maxRating})`
                          : ''}
                      </span>
                    )}
                  </div>

                  {/* Proportional bar */}
                  <div className="flex items-center gap-3">
                    <div className="h-1.5 w-full max-w-[220px] overflow-hidden rounded-full bg-surface-subtle">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-300"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                      {sharePct}%
                    </span>
                  </div>

                  {/* Difficulty / streak metadata */}
                  {(item.breakdown.length > 0 || item.activeDays !== null || item.maxStreak !== null) && (
                    <p className="font-mono text-[11px] text-ink-muted tabular-nums">
                      {item.breakdown.map((b) => `${b.count} ${b.label}`).join(' · ')}
                      {item.breakdown.length > 0 && (item.activeDays !== null || item.maxStreak !== null)
                        ? '  |  '
                        : ''}
                      {[
                        item.activeDays !== null ? `${item.activeDays} active days` : null,
                        item.maxStreak !== null ? `max streak ${item.maxStreak}` : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                </div>

                <div className="shrink-0 sm:text-right">
                  <p className="font-mono text-2xl font-medium text-ink tabular-nums leading-none">
                    {item.solved}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-ink-subtle">solved</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Honest fallback */}
      {status === 'fallback' && (
        <div className="rounded-lg border border-line bg-surface p-5 text-sm text-ink-muted">
          Live Codolio platform counts could not be loaded right now. View all stats directly at{' '}
          <a
            href={PROFILE.codolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            codolio.com/profile/{PROFILE.codolioUsername}
          </a>
          .
        </div>
      )}
    </div>
  );
};
