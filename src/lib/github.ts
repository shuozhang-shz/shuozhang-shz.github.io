export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  location: string | null;
  bio: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  topics: string[];
}

export interface GitHubData {
  user: GitHubUser;
  repos: GitHubRepo[];
}

export interface GitHubCache {
  version: 1;
  savedAt: number;
  data: GitHubData;
}

export type GitHubRequestStatus =
  | "loading"
  | "live"
  | "cached"
  | "fallback";

export const CACHE_TTL = 6 * 60 * 60 * 1000;
const API_ROOT = "https://api.github.com";

export function sortRepositories(repos: GitHubRepo[]): GitHubRepo[] {
  return repos
    .filter((repo) => !repo.fork && !repo.archived)
    .sort((a, b) => {
      const starDifference = b.stargazers_count - a.stargazers_count;
      if (starDifference !== 0) return starDifference;
      return Date.parse(b.updated_at) - Date.parse(a.updated_at);
    });
}

export function cacheKey(username: string): string {
  return `github-profile:${username}:v1`;
}

export function readGitHubCache(
  username: string,
  storage: Pick<Storage, "getItem"> = localStorage,
  now = Date.now(),
): { data: GitHubData; fresh: boolean } | null {
  try {
    const raw = storage.getItem(cacheKey(username));
    if (!raw) return null;
    const cached = JSON.parse(raw) as GitHubCache;
    if (cached.version !== 1 || !cached.data?.user || !Array.isArray(cached.data.repos)) {
      return null;
    }
    return {
      data: cached.data,
      fresh: now - cached.savedAt < CACHE_TTL,
    };
  } catch {
    return null;
  }
}

export function writeGitHubCache(
  username: string,
  data: GitHubData,
  storage: Pick<Storage, "setItem"> = localStorage,
  now = Date.now(),
): void {
  const value: GitHubCache = { version: 1, savedAt: now, data };
  try {
    storage.setItem(cacheKey(username), JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private browsing; live data still works.
  }
}

export async function fetchGitHubData(
  username: string,
  signal?: AbortSignal,
  fetcher: typeof fetch = fetch,
): Promise<GitHubData> {
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const [userResponse, reposResponse] = await Promise.all([
    fetcher(`${API_ROOT}/users/${username}`, { headers, signal }),
    fetcher(`${API_ROOT}/users/${username}/repos?per_page=100&sort=updated`, {
      headers,
      signal,
    }),
  ]);

  if (!userResponse.ok || !reposResponse.ok) {
    throw new Error(`GitHub request failed (${userResponse.status}/${reposResponse.status})`);
  }

  const user = (await userResponse.json()) as GitHubUser;
  const repos = (await reposResponse.json()) as GitHubRepo[];
  return { user, repos: sortRepositories(repos) };
}
