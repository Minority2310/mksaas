import Link from "next/link";
import { MarketingShell } from "@/components/marketing-shell";

export default function NotFound() {
  return (
    <MarketingShell>
      <main className="mx-auto flex min-h-[70vh] w-full max-w-4xl items-center px-6 py-16 md:px-10">
        <div className="content-shell w-full rounded-[2rem] p-8 md:p-12">
          <p className="section-label">404</p>
          <h1 className="mt-4 font-[family-name:var(--font-serif)] text-4xl md:text-5xl">
            这个页面不存在，或者还没有被生成。
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[color:var(--muted)]">
            你可以回到首页，或者直接进入博客与知识库继续浏览。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white dark:bg-[color:var(--accent)] dark:text-zinc-950"
            >
              回到首页
            </Link>
            <Link
              href="/docs"
              className="rounded-full border border-[color:var(--card-border)] px-5 py-3 text-sm font-semibold"
            >
              打开知识库
            </Link>
          </div>
        </div>
      </main>
    </MarketingShell>
  );
}
