import { useCallback, useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export interface CodolioDifficultyItem {
  label: string;
  count: number;
}

export interface CodolioPlatformStats {
  platform: string;
  label: string;
  handle: string;
  profileUrl: string;
  solved: number;
  breakdown: CodolioDifficultyItem[];
  currentRating: number | null;
  maxRating: number | null;
  activeDays: number | null;
  maxStreak: number | null;
}

export interface CodolioSummary {
  totalSolved: number;
  platformsCount: number;
  lastSyncedAt: string;
}

type CodolioStatus = 'loading' | 'ready' | 'fallback';

interface CodolioState {
  status: CodolioStatus;
  summary: CodolioSummary | null;
  platforms: CodolioPlatformStats[];
  refresh: () => void;
}

const PLATFORM_LABELS: Record<string, string> = {
  leetcode: 'LeetCode',
  geeksforgeeks: 'GeeksforGeeks',
  codechef: 'CodeChef',
  codeforces: 'Codeforces',
  hackerrank: 'HackerRank',
  atcoder: 'AtCoder',
  codestudio: 'CodeStudio',
  interviewbit: 'InterviewBit',
};

const getPlatformUrl = (platform: string, handle: string): string => {
  const safe = encodeURIComponent(handle);
  switch (platform.toLowerCase()) {
    case 'leetcode':
      return `https://leetcode.com/u/${safe}/`;
    case 'geeksforgeeks':
      return `https://www.geeksforgeeks.org/user/${safe}/`;
    case 'codechef':
      return `https://www.codechef.com/users/${safe}`;
    case 'codeforces':
      return `https://codeforces.com/profile/${safe}`;
    case 'hackerrank':
      return `https://www.hackerrank.com/profile/${safe}`;
    case 'atcoder':
      return `https://atcoder.jp/users/${safe}`;
    default:
      return PROFILE.codolioUrl;
  }
};

const formatPlatformLabel = (platform: string): string => {
  const key = platform.toLowerCase();
  if (PLATFORM_LABELS[key]) return PLATFORM_LABELS[key];
  return platform.charAt(0).toUpperCase() + platform.slice(1);
};

interface RawQuestionStats {
  totalQuestionCounts?: number | null;
  easyQuestionCounts?: number | null;
  mediumQuestionCounts?: number | null;
  hardQuestionCounts?: number | null;
  basicQuestionCounts?: number | null;
  schoolQuestionCounts?: number | null;
}

interface RawPlatformEntry {
  platform?: string;
  userStats?: {
    handle?: string | null;
    currentRating?: number | null;
    maxRating?: number | null;
  } | null;
  totalQuestionStats?: RawQuestionStats | null;
  dailyActivityStatsResponse?: {
    totalActiveDays?: number | null;
    maxStreak?: number | null;
  } | null;
}

export const useCodolioData = (): CodolioState => {
  const [status, setStatus] = useState<CodolioStatus>('loading');
  const [summary, setSummary] = useState<CodolioSummary | null>(null);
  const [platforms, setPlatforms] = useState<CodolioPlatformStats[]>([]);
  const [reloadKey, setReloadKey] = useState(0);

  const refresh = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    const fetchCodolio = async () => {
      setStatus('loading');
      try {
        const res = await fetch(
          `https://api.codolio.com/profile?userKey=${encodeURIComponent(PROFILE.codolioUsername)}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error(`Codolio API responded with ${res.status}`);
        }

        const json = await res.json();
        const rawList: RawPlatformEntry[] =
          json?.data?.platformProfiles?.platformProfiles ?? [];

        if (!Array.isArray(rawList) || rawList.length === 0) {
          throw new Error('No platform entries returned by Codolio');
        }

        const parsed: CodolioPlatformStats[] = rawList
          .filter((entry): entry is RawPlatformEntry & { platform: string } =>
            Boolean(entry?.platform)
          )
          .map((entry) => {
            const q = entry.totalQuestionStats ?? {};
            const solved = Number(q.totalQuestionCounts ?? 0) || 0;
            const breakdown: CodolioDifficultyItem[] = [];

            if (q.schoolQuestionCounts) {
              breakdown.push({ label: 'School', count: q.schoolQuestionCounts });
            }
            if (q.basicQuestionCounts) {
              breakdown.push({ label: 'Basic', count: q.basicQuestionCounts });
            }
            if (q.easyQuestionCounts) {
              breakdown.push({ label: 'Easy', count: q.easyQuestionCounts });
            }
            if (q.mediumQuestionCounts) {
              breakdown.push({ label: 'Medium', count: q.mediumQuestionCounts });
            }
            if (q.hardQuestionCounts) {
              breakdown.push({ label: 'Hard', count: q.hardQuestionCounts });
            }

            const handle = entry.userStats?.handle ?? '';
            const currentRating =
              typeof entry.userStats?.currentRating === 'number'
                ? Math.round(entry.userStats.currentRating)
                : null;
            const maxRating =
              typeof entry.userStats?.maxRating === 'number'
                ? Math.round(entry.userStats.maxRating)
                : null;

            return {
              platform: entry.platform.toLowerCase(),
              label: formatPlatformLabel(entry.platform),
              handle,
              profileUrl: handle
                ? getPlatformUrl(entry.platform, handle)
                : PROFILE.codolioUrl,
              solved,
              breakdown,
              currentRating,
              maxRating,
              activeDays:
                typeof entry.dailyActivityStatsResponse?.totalActiveDays === 'number'
                  ? entry.dailyActivityStatsResponse.totalActiveDays
                  : null,
              maxStreak:
                typeof entry.dailyActivityStatsResponse?.maxStreak === 'number' &&
                entry.dailyActivityStatsResponse.maxStreak > 0
                  ? entry.dailyActivityStatsResponse.maxStreak
                  : null,
            };
          });

        const totalSolved = parsed.reduce((sum, p) => sum + p.solved, 0);

        setPlatforms(parsed);
        setSummary({
          totalSolved,
          platformsCount: parsed.length,
          lastSyncedAt: new Date().toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }),
        });
        setStatus('ready');
      } catch {
        if (!controller.signal.aborted) {
          setStatus('fallback');
        }
      } finally {
        window.clearTimeout(timeoutId);
      }
    };

    fetchCodolio();

    return () => {
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, [reloadKey]);

  return { status, summary, platforms, refresh };
};
