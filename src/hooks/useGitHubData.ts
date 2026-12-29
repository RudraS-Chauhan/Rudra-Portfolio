import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export interface GitHubProfileStats {
  publicRepos: number;
  followers: number;
  following: number;
  avatarUrl?: string;
}

export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  htmlUrl: string;
  homepage: string | null;
  updatedAt: string;
}

interface UseGitHubDataResult {
  status: 'loading' | 'ready' | 'fallback';
  stats: GitHubProfileStats | null;
  repos: GitHubRepoItem[];
}

export function useGitHubData(): UseGitHubDataResult {
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [stats, setStats] = useState<GitHubProfileStats | null>(null);
  const [repos, setRepos] = useState<GitHubRepoItem[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 7000);

    async function fetchGitHub() {
      try {
        const username = PROFILE.githubUsername;
        const headers = { Accept: 'application/vnd.github+json' };

        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, {
            signal: controller.signal,
            headers,
          }),
          fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
            { signal: controller.signal, headers }
          ),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error('GitHub API request unavailable');
        }

        const profileJson = await profileRes.json();
        const reposJson = await reposRes.json();

        setStats({
          publicRepos: typeof profileJson.public_repos === 'number' ? profileJson.public_repos : 0,
          followers: typeof profileJson.followers === 'number' ? profileJson.followers : 0,
          following: typeof profileJson.following === 'number' ? profileJson.following : 0,
          avatarUrl: typeof profileJson.avatar_url === 'string' ? profileJson.avatar_url : undefined,
        });

        if (Array.isArray(reposJson)) {
          const filtered = reposJson
            .filter(
              (r) =>
                r &&
                !r.fork &&
                typeof r.name === 'string' &&
                r.name.toLowerCase() !== 'shareshelf'
            )
            .sort((a, b) => {
              const starDiff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
              if (starDiff !== 0) return starDiff;
              return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
            })
            .slice(0, 5)
            .map((r) => ({
              id: r.id,
              name: r.name,
              description: r.description || null,
              language: r.language || null,
              stargazersCount: r.stargazers_count || 0,
              forksCount: r.forks_count || 0,
              htmlUrl: r.html_url,
              homepage: r.homepage || null,
              updatedAt: r.updated_at,
            }));

          setRepos(filtered);
        }

        setStatus('ready');
      } catch {
        if (!controller.signal.aborted) {
          setStatus('fallback');
        }
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    fetchGitHub();

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return { status, stats, repos };
}
