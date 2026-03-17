---
title: Getting Started
description: 本地启动、内容目录约定，以及开发时最常用的脚本。
---

## 环境要求

- Node.js 22
- pnpm 10

## 常用命令

```bash
pnpm install
pnpm dev
pnpm preview
```

## 内容目录

- `content/blog/*.md`
- `content/docs/**/*.md`

构建前会执行 `content:sync`，把 Markdown 原文同步到 `public/`，这样页面和 `.md` 直链能共享同一份内容。

