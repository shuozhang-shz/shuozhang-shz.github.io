import { useEffect, useState } from "react";
import {
  fetchGitHubData,
  readGitHubCache,
  type GitHubData,
  type GitHubRequestStatus,
  writeGitHubCache,
} from "../lib/github";

interface GitHubState {
  data: GitHubData | null;
  status: GitHubRequestStatus;
}

export function useGitHubData(username: string): GitHubState {
  const [state, setState] = useState<GitHubState>(() => {
    const cached = readGitHubCache(username);
    return cached
      ? { data: cached.data, status: "cached" }
      : { data: null, status: "loading" };
  });

  useEffect(() => {
    const cached = readGitHubCache(username);
    if (cached?.fresh) {
      return;
    }

    const controller = new AbortController();
    let disposed = false;
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    fetchGitHubData(username, controller.signal)
      .then((data) => {
        window.clearTimeout(timeout);
        writeGitHubCache(username, data);
        setState({ data, status: "live" });
      })
      .catch((error: unknown) => {
        window.clearTimeout(timeout);
        if (disposed && error instanceof DOMException && error.name === "AbortError") return;
        setState((current) => ({
          data: current.data ?? cached?.data ?? null,
          status: current.data || cached?.data ? "cached" : "fallback",
        }));
      });

    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [username]);

  return state;
}
