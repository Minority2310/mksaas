import { BookOpenText, CopyCheck, Search, Sparkles } from "lucide-react";

export const siteConfig = {
  githubUrl: "https://github.com/your-org/your-repo"
};

export const techStack = [
  {
    category: "Framework",
    name: "Next.js 16",
    description: "使用 App Router 统一首页、博客、文档和 API 路由。"
  },
  {
    category: "Docs",
    name: "Fumadocs",
    description: "负责文档侧边栏、TOC 和搜索弹框体验。"
  },
  {
    category: "Deployment",
    name: "Cloudflare Workers",
    description: "通过 OpenNext 适配 Next.js，并使用 GitHub 触发自动部署。"
  },
  {
    category: "Content",
    name: "Markdown-first",
    description: "博客与知识库原文统一保存在 `content/`，同时导出公开 `.md` 链接。"
  }
] as const;

export const featureSections = [
  {
    title: "首页模块",
    description: "用静态配置驱动 Hero、技术栈、FAQ 和 CTA，先把转化主线搭出来。",
    points: ["统一导航到 Blog 与 Docs", "结构接近参考站，但不做 1:1 复刻", "后续可逐步接案例、定价和客户证言"],
    icon: Sparkles
  },
  {
    title: "博客模块",
    description: "文章来自 Markdown 内容源，构建前同步元数据和原文链接。",
    points: ["列表页按日期排序", "详情页渲染 Markdown", "每篇文章都有 `.md` 直链"],
    icon: BookOpenText
  },
  {
    title: "知识库模块",
    description: "由 Fumadocs 承担文档页框架，自动提供目录树、锚点和搜索能力。",
    points: ["左侧侧边栏", "右侧 TOC", "搜索弹框通过 `/api/search` 提供结果"],
    icon: Search
  },
  {
    title: "Markdown 能力",
    description: "页面对外公开的 Markdown 作为一等公民存在，复制和直链共享同一结果。",
    points: ["Copy Page 直接 fetch `.md`", "避免从 DOM 反推 Markdown", "页面内容和原文保持一致"],
    icon: CopyCheck
  }
] as const;

export const faqs = [
  {
    question: "为什么还要暴露 `.md` 链接？",
    answer: "因为 AI 工具、知识检索和外部自动化通常更适合消费纯文本 Markdown，而不是页面 DOM。"
  },
  {
    question: "Copy Page 为什么不直接复制页面内容？",
    answer: "直接复制页面内容容易受样式和组件影响，读取 `.md` 原文更稳定，也更容易保证一致性。"
  },
  {
    question: "为什么首页、博客、知识库放在同一个仓库？",
    answer: "这样可以共享导航、设计系统、部署链路和内容约定，维护成本更低。"
  }
] as const;
