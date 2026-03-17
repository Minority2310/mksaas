---
title: Copy Page 与原始 Markdown 链接如何协同
description: 复制按钮和 .md 直链应该共享同一份规范化内容，避免页面与原文漂移。
date: 2026-03-12
tags:
  - Markdown
  - UX
  - Docs
draft: false
---

支持 `Copy Page` 时，最容易踩的坑是从页面 DOM 反推 Markdown。

这样做的问题很多：

- 标题和正文可能被组件拆开。
- 代码块、链接和表格容易丢格式。
- 页面样式改动后，复制结果也会悄悄变化。

更稳的做法，是把“页面对外公开的 Markdown”视为一等公民：

1. 内容源仍然写在 `content/` 目录。
2. 构建阶段把每篇内容导出到 `public/**/*.md`。
3. 页面上的 `Copy Page` 按钮只请求对应 `.md` 链接。

这样就能得到两个很重要的结果：

- 浏览器访问 `/docs/codebase.md` 时能拿到纯 Markdown。
- 点击复制按钮时，得到的文本和该链接完全一致。

这套规则看起来简单，但会让后续搜索、分享、AI 消费和自动化工具接入都更顺手。

