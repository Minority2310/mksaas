---
title: Codebase
description: 代码结构、关键路由和内容同步脚本的职责。
---

## 目录约定

- `src/app`：页面与 API 路由
- `src/components`：通用界面组件
- `src/lib`：内容与配置相关的辅助逻辑
- `content`：博客和知识库内容源
- `scripts/content-sync.ts`：同步原始 Markdown 到 `public/`

## 关键能力

### 博客

博客页面从构建阶段生成的清单中读取元数据与正文，避免部署到 Workers 后再依赖运行时文件系统。

### 文档

文档页面由 Fumadocs 提供侧边栏、目录和搜索体验。

### Markdown 原文

每个博客和文档页面都有一个公开的 `.md` 地址，`Copy Page` 也直接读取这个地址来保证一致性。

