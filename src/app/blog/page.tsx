import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllBlogPosts } from "@/lib/blog";

export const metadata = {
  title: "Blog",
  description: "产品内容、工程决策和可复制的 Markdown 页面示例。"
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10 md:px-10">
      <section className="content-shell rounded-[2rem] px-6 py-8 md:px-8 md:py-10">
        <p className="section-label">Blog</p>
        <h1 className="mt-4 font-[family-name:var(--font-serif)] text-4xl md:text-5xl">
          把内容站的设计、实现和部署过程写成可以复用的文章。
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[color:var(--muted)]">
          这里承接项目更新、实现思路、产品方法和文档化经验。每篇文章也都暴露对应的 Markdown 原文地址。
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.slug} className="content-shell rounded-[1.75rem] p-6">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[color:var(--muted)]">
              <span>{new Date(post.date).toLocaleDateString("zh-CN")}</span>
              <span>·</span>
              <span>{post.readingTime}</span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold">{post.title}</h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{post.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[color:var(--card-border)] px-3 py-1 text-xs font-medium text-[color:var(--muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between gap-4">
              <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold">
                阅读全文
                <ArrowRight className="size-4" />
              </Link>
              <Link href={post.rawPath} className="text-sm text-[color:var(--muted)] underline underline-offset-4">
                Markdown
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
