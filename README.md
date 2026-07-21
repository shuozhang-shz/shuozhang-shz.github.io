# 张朔 · Shuo Zhang

一个以航空蓝与云白为主色的双语个人介绍网站，使用 React、TypeScript、Motion 和 GitHub REST API 构建。

## 本地运行

```bash
pnpm install
pnpm dev
```

质量检查：

```bash
pnpm lint
pnpm test
pnpm build
```

## 更新内容

- 个人信息、教育经历、研究方向和代表作集中维护在 `src/content/profile.ts`。
- 研究方向和代表作数组目前为空，填入内容后可以替换对应的“持续更新中”状态。
- GitHub 用户名为 `shuozhang-shz`；公开资料和仓库由浏览器读取并缓存六小时。

## GitHub Pages

仓库包含自动部署工作流。将代码推送至 `main` 分支后，在仓库 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**。Vite 使用相对资源路径，可同时适配用户主页仓库和项目子路径。
