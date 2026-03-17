import manifest from "@/lib/generated/blog-manifest.json";

export type BlogPost = (typeof manifest)[number];

export function getAllBlogPosts(): BlogPost[] {
  return manifest;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return manifest.find((post) => post.slug === slug);
}
