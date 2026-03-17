import Link from "next/link";
import { Github, LibraryBig, Newspaper } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function MarketingShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-black/5 bg-[color:var(--background)]/80 backdrop-blur-xl dark:border-white/8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 md:px-10 lg:px-12">
          <Link href="/" className="inline-flex items-center gap-3 font-semibold">
            <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-zinc-950 text-sm font-bold text-white dark:bg-[color:var(--accent)] dark:text-zinc-950">
              M
            </span>
            <span className="text-sm md:text-base">MkSaaS Content Site</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link href="/">首页</Link>
            <Link href="/blog" className="inline-flex items-center gap-2">
              <Newspaper className="size-4" />
              Blog
            </Link>
            <Link href="/docs" className="inline-flex items-center gap-2">
              <LibraryBig className="size-4" />
              Docs
            </Link>
          </nav>

          <Link
            href={siteConfig.githubUrl}
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--card-border)] px-4 py-2 text-sm font-medium transition hover:bg-white/70 dark:hover:bg-white/8"
          >
            <Github className="size-4" />
            GitHub
          </Link>
        </div>
      </header>

      {children}

      <footer className="border-t border-black/5 dark:border-white/8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:px-10 lg:px-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-lg font-semibold">内容、文档和 Markdown 链接保持同源。</p>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[color:var(--muted)]">
              这个仓库的目标是把产品首页、博客和知识库放进同一套 Next.js 与 Cloudflare Workers 链路里。
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-[color:var(--muted)]">
            <Link href="/blog">Blog</Link>
            <Link href="/docs">Docs</Link>
            <Link href="/docs/codebase.md">Raw Markdown</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
