import { describe, expect, it, vi } from "vitest";
import {
  CACHE_TTL,
  cacheKey,
  fetchGitHubData,
  readGitHubCache,
  sortRepositories,
  writeGitHubCache,
  type GitHubData,
  type GitHubRepo,
} from "./github";

function repo(overrides: Partial<GitHubRepo>): GitHubRepo {
  return {
    id: 1,
    name: "repo",
    html_url: "https://github.com/test/repo",
    description: null,
    language: "TypeScript",
    stargazers_count: 0,
    fork: false,
    archived: false,
    updated_at: "2026-01-01T00:00:00Z",
    topics: [],
    ...overrides,
  };
}

const data: GitHubData = {
  user: {
    login: "shuozhang-shz",
    name: "Shuo.Zhang",
    avatar_url: "https://example.com/avatar.png",
    html_url: "https://github.com/shuozhang-shz",
    location: "Lorient, France",
    bio: null,
  },
  repos: [],
};

describe("sortRepositories", () => {
  it("removes forks and archived repos, then sorts by stars and update time", () => {
    const result = sortRepositories([
      repo({ id: 1, name: "old", stargazers_count: 2, updated_at: "2025-01-01T00:00:00Z" }),
      repo({ id: 2, name: "new", stargazers_count: 2, updated_at: "2026-01-01T00:00:00Z" }),
      repo({ id: 3, name: "popular", stargazers_count: 10 }),
      repo({ id: 4, name: "fork", stargazers_count: 100, fork: true }),
      repo({ id: 5, name: "archived", stargazers_count: 100, archived: true }),
    ]);

    expect(result.map((item) => item.name)).toEqual(["popular", "new", "old"]);
  });
});

describe("GitHub cache", () => {
  it("writes and reads fresh cached data", () => {
    const values = new Map<string, string>();
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    };

    writeGitHubCache("shuozhang-shz", data, storage, 1000);
    expect(values.has(cacheKey("shuozhang-shz"))).toBe(true);
    expect(readGitHubCache("shuozhang-shz", storage, 1000 + CACHE_TTL - 1)).toEqual({
      data,
      fresh: true,
    });
  });

  it("keeps expired data but marks it stale", () => {
    const storage = {
      getItem: () => JSON.stringify({ version: 1, savedAt: 0, data }),
    };
    expect(readGitHubCache("shuozhang-shz", storage, CACHE_TTL + 1)?.fresh).toBe(false);
  });

  it("ignores malformed cached values", () => {
    expect(readGitHubCache("shuozhang-shz", { getItem: () => "not-json" })).toBeNull();
  });
});

describe("fetchGitHubData", () => {
  it("fetches the user and sorted repositories", async () => {
    const fetcher = vi.fn(async (url: string | URL | Request) => ({
      ok: true,
      status: 200,
      json: async () =>
        String(url).includes("/repos")
          ? [repo({ id: 2, name: "featured", stargazers_count: 5 }), repo({ id: 1, name: "fork", fork: true })]
          : data.user,
    })) as unknown as typeof fetch;

    const result = await fetchGitHubData("shuozhang-shz", undefined, fetcher);
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(result.user.login).toBe("shuozhang-shz");
    expect(result.repos.map((item) => item.name)).toEqual(["featured"]);
  });

  it("rejects non-successful responses", async () => {
    const fetcher = vi.fn(async () => ({ ok: false, status: 403 })) as unknown as typeof fetch;
    await expect(fetchGitHubData("shuozhang-shz", undefined, fetcher)).rejects.toThrow("GitHub request failed");
  });
});
