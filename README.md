# MkSaaS Content Site

一个基于 Next.js 16、Fumadocs 与 Cloudflare Workers 的内容站示例，内置：

- 首页
- 博客
- 知识库
- `Copy Page`
- 页面对应的 `.md` 原文直链

## 本地开发

```bash
pnpm install
pnpm dev
```

常用命令：

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
pnpm deploy
```

## 内容目录

```text
content/blog/*.md
content/docs/**/*.md
content/docs/meta.json
```

## Markdown 原文导出

构建前会自动执行：

```bash
pnpm run prepare:content
```

这个步骤会：

1. 生成 Fumadocs 需要的 `.source/`
2. 把博客和文档的公开 Markdown 同步到 `public/blog/*.md` 与 `public/docs/**/*.md`
3. 生成博客列表依赖的 `src/lib/generated/blog-manifest.json`

## Cloudflare Workers

项目已经按 OpenNext for Cloudflare 的方式配置：

- `wrangler.jsonc`
- `open-next.config.ts`
- `pnpm preview`
- `pnpm deploy`

建议部署方式：

1. 把仓库推到 GitHub
2. 在 Cloudflare Workers Builds 中连接 GitHub 仓库
3. 生产分支设为 `main`
4. Build / Deploy 命令直接使用仓库里的默认脚本

## 验证结果

已本地验证：

- `pnpm run lint`
- `pnpm run typecheck`
- `pnpm run build`
- `pnpm exec opennextjs-cloudflare build --skipBuild`
- `pnpm exec opennextjs-cloudflare preview`

并确认以下路由在本地 Workers 预览中返回成功：

- `/`
- `/blog/launching-weekend-site`
- `/blog/launching-weekend-site.md`
- `/docs/codebase`
- `/docs/codebase.md`
