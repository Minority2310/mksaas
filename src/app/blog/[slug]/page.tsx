import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkdownBody } from "@/components/markdown-body";
import { PageActions } from "@/components/page-actions";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found"
    };
  }

  return {
    title: post.title,
    description: post.description
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-10 md:px-10">
      <article className="content-shell rounded-[2rem] px-6 py-8 md:px-10 md:py-10">
        <div className="flex flex-wrap items-center gap-3 text-sm text-[color:var(--muted)]">
          <span>{new Date(post.date).toLocaleDateString("zh-CN")}</span>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>
        <h1 className="mt-5 font-[family-name:var(--font-serif)] text-4xl leading-tight md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-8 text-[color:var(--muted)]">{post.description}</p>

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

        <PageActions rawUrl={post.rawPath} className="mt-8" />

        <div className="mt-8">
          <MarkdownBody markdown={post.body} />
        </div>
      </article>
    </main>
  );
}
