import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

function mockGitHub(repos: unknown[] = []) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string | URL | Request) => ({
      ok: true,
      status: 200,
      json: async () =>
        String(input).includes("/repos")
          ? repos
          : {
              login: "shuozhang-shz",
              name: "Shuo.Zhang",
              avatar_url: "https://example.com/avatar.png",
              html_url: "https://github.com/shuozhang-shz",
              location: "Lorient, France",
              bio: null,
            },
    })),
  );
}

describe("personal site", () => {
  beforeEach(() => mockGitHub());

  it("renders the Chinese profile, education, and empty content states", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("张朔");
    expect(screen.getByText("浙江大学")).toBeInTheDocument();
    expect(screen.getByText("西南交通大学")).toBeInTheDocument();
    expect(screen.getByText("内容持续更新中")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "论文成果" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "专利成果" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "GitHub 项目" })).not.toBeInTheDocument();
  });

  it("switches the complete interface to English and persists the choice", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "切换为英文" }));

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Shuo Zhang");
    expect(screen.getByRole("heading", { name: "Education" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Research Outputs" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Research Outputs" })).toBeInTheDocument();
    expect(screen.getByText("Zhejiang University")).toBeInTheDocument();
    expect(localStorage.getItem("locale")).toBe("en");
  });

  it("toggles and persists the color theme", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe("light");

    await user.click(screen.getByRole("button", { name: "切换明暗主题" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
  });

  it("shows a repository section only when public repositories exist", async () => {
    mockGitHub([
      {
        id: 1,
        name: "flight-lab",
        html_url: "https://github.com/shuozhang-shz/flight-lab",
        description: "A flight simulation project",
        language: "TypeScript",
        stargazers_count: 3,
        fork: false,
        archived: false,
        updated_at: "2026-07-21T00:00:00Z",
        topics: [],
      },
    ]);
    render(<App />);

    await waitFor(() => expect(screen.getByRole("heading", { name: "GitHub 项目" })).toBeInTheDocument());
    expect(screen.getByRole("heading", { name: "flight-lab" })).toBeInTheDocument();
  });

  it("keeps fixed personal details visible when GitHub is unavailable", () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    render(<App />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("张朔");
    expect(screen.getByText("现居 浙江省杭州市")).toBeInTheDocument();
    expect(screen.getByText("生日 2004.07.24")).toBeInTheDocument();
    expect(screen.queryByText(/GitHub 资料/)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /访问 GitHub/ })).toHaveAttribute(
      "href",
      "https://github.com/shuozhang-shz",
    );
  });
});
