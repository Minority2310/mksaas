import Link from "next/link";
import { ArrowRight, BookOpenText, CopyCheck, Files, Search, Sparkles } from "lucide-react";
import { MarketingShell } from "@/components/marketing-shell";
import { faqs, featureSections, siteConfig, techStack } from "@/lib/site-config";

export default function HomePage() {
  return (
    <MarketingShell>
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-6 py-10 md:px-10 lg:px-12">
        <section className="hero-grid content-shell relative overflow-hidden rounded-[2rem] px-6 py-10 md:px-10 md:py-14">
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-zinc-900/20 to-transparent dark:via-white/20" />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="space-y-6">
              <span className="section-label">Weekend-ready Content Hub</span>
              <div className="max-w-3xl space-y-4">
                <h1 className="font-[family-name:var(--font-serif)] text-4xl leading-tight md:text-6xl">
                  一个仓库里同时交付首页、博客、知识库和可复制的 Markdown 页面。
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[color:var(--muted)] md:text-lg">
                  这套模板把内容站最常见的三条链路放在一起：营销首页负责转化，博客负责持续输出，
                  文档负责解释与搜索；同时每一页都能直接打开 `.md` 原文。
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/docs"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px] dark:bg-[color:var(--accent)] dark:text-zinc-950"
                >
                  查看知识库
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 rounded-full border border-[color:var(--card-border)] px-5 py-3 text-sm font-semibold transition hover:bg-white/60 dark:hover:bg-white/8"
                >
                  浏览博客
                </Link>
              </div>

              <div className="grid gap-3 pt-3 md:grid-cols-3">
                {[
                  ["统一内容源", "页面渲染、复制和 .md 直链共享同一份内容。"],
                  ["Cloudflare 部署", "GitHub 推送后直接由 Workers Builds 构建和发布。"],
                  ["文档搜索", "Fumadocs 提供目录、TOC 和搜索体验。"]
                ].map(([title, description]) => (
                  <div key={title} className="rounded-2xl border border-[color:var(--card-border)] bg-white/50 p-4 dark:bg-white/5">
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">{description}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="content-shell rounded-[1.75rem] p-5">
              <p className="section-label">MVP Snapshot</p>
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl bg-zinc-950 p-5 text-white dark:bg-zinc-50 dark:text-zinc-950">
                  <p className="text-sm font-medium uppercase tracking-[0.16em] text-white/60 dark:text-zinc-500">
                    Route Contract
                  </p>
                  <div className="mt-4 space-y-2 text-sm">
                    <div>/</div>
                    <div>/blog</div>
                    <div>/blog/[slug]</div>
                    <div>/blog/[slug].md</div>
                    <div>/docs/[...slug]</div>
                    <div>/docs/[...slug].md</div>
                  </div>
                </div>
                <div className="rounded-2xl border border-[color:var(--card-border)] p-5">
                  <p className="text-sm font-semibold">关键交付</p>
                  <ul className="mt-3 space-y-3 text-sm leading-7 text-[color:var(--muted)]">
                    <li>Copy Page 直接复制 Markdown 原文</li>
                    <li>Docs 侧边栏、TOC、搜索全部可用</li>
                    <li>首页、博客、文档共用一套设计语言</li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="section-label">Tech Stack</p>
              <h2 className="mt-3 text-3xl font-semibold">围绕内容站目标收敛出来的技术栈</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {techStack.map((item) => (
              <article
                key={item.name}
                className="content-shell rounded-[1.5rem] p-5 transition hover:-translate-y-1"
              >
                <p className="text-sm font-semibold text-[color:var(--muted)]">{item.category}</p>
                <h3 className="mt-3 text-xl font-semibold">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div>
            <p className="section-label">Core Modules</p>
            <h2 className="mt-3 text-3xl font-semibold">每个模块都围绕一个很具体的任务设计</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {featureSections.map((section) => (
              <article key={section.title} className="content-shell rounded-[1.75rem] p-6">
                <div className="flex items-center gap-3">
                  <section.icon className="size-5 text-amber-600 dark:text-amber-300" />
                  <h3 className="text-xl font-semibold">{section.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">{section.description}</p>
                <ul className="mt-5 space-y-3 text-sm leading-7">
                  {section.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 size-1.5 rounded-full bg-amber-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {[
            {
              href: "/blog",
              title: "博客入口",
              description: "展示更新、案例和操作方法，支持列表页和详情页。",
              icon: BookOpenText
            },
            {
              href: "/docs",
              title: "知识库入口",
              description: "提供可搜索文档、目录导航和 Markdown 直链。",
              icon: Search
            },
            {
              href: "/docs/codebase.md",
              title: "Markdown 原文示例",
              description: "直接打开某个页面对应的纯 Markdown 资源。",
              icon: Files
            }
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="content-shell group rounded-[1.75rem] p-6 transition hover:-translate-y-1"
            >
              <card.icon className="size-6 text-amber-600 dark:text-amber-300" />
              <h3 className="mt-4 text-2xl font-semibold">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{card.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                进入
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="content-shell rounded-[1.75rem] p-6">
            <p className="section-label">FAQ</p>
            <div className="mt-4 space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-[color:var(--card-border)] p-4">
                  <h3 className="text-base font-semibold">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="content-shell rounded-[1.75rem] bg-zinc-950 p-6 text-white dark:bg-[color:var(--accent)] dark:text-zinc-950">
            <p className="section-label text-white/60 dark:text-zinc-700">Final CTA</p>
            <h2 className="mt-4 text-3xl font-semibold">我们先把内容链路做对，再逐步扩到产品站。</h2>
            <p className="mt-4 text-sm leading-7 text-white/78 dark:text-zinc-700">
              这个版本先解决首页、博客、知识库和 Markdown 一致性。后续如果要扩评论、会员、CMS，再继续叠加。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/docs/getting-started"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-zinc-950"
              >
                开始接入
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href={siteConfig.githubUrl}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white dark:border-zinc-900/15 dark:text-zinc-950"
              >
                查看仓库占位链接
              </Link>
            </div>
          </div>
        </section>
      </main>
    </MarketingShell>
  );
}
