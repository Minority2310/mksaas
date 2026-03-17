import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { z } from "zod";

const rootDir = process.cwd();
const blogDir = path.join(rootDir, "content/blog");
const docsDir = path.join(rootDir, "content/docs");
const publicDir = path.join(rootDir, "public");
const generatedDir = path.join(rootDir, "src/lib/generated");

const blogSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.union([z.string().min(1), z.date()]).transform((value) => {
    if (value instanceof Date) return value.toISOString().slice(0, 10);
    return value;
  }),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false)
});

const docSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1)
});

async function listMarkdownFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const absolute = path.join(dir, entry.name);
      if (entry.isDirectory()) return listMarkdownFiles(absolute);
      if (entry.isFile() && entry.name.endsWith(".md")) return [absolute];
      return [];
    })
  );

  return files.flat().sort();
}

function normalizeMarkdown(title, body) {
  const trimmed = body.trim();
  const hasH1 = /^#\s+/m.test(trimmed);

  if (!trimmed) {
    return `# ${title}\n`;
  }

  if (hasH1) {
    return `${trimmed}\n`;
  }

  return `# ${title}\n\n${trimmed}\n`;
}

async function resetGeneratedDirectories() {
  await rm(path.join(publicDir, "blog"), { recursive: true, force: true });
  await rm(path.join(publicDir, "docs"), { recursive: true, force: true });
  await mkdir(path.join(publicDir, "blog"), { recursive: true });
  await mkdir(path.join(publicDir, "docs"), { recursive: true });
  await mkdir(generatedDir, { recursive: true });
}

async function syncBlog() {
  const files = await listMarkdownFiles(blogDir);
  const manifest = [];

  for (const file of files) {
    const relative = path.relative(blogDir, file);
    const slug = relative.replace(/\.md$/, "");
    const raw = await readFile(file, "utf8");
    const parsed = matter(raw);
    const frontmatter = blogSchema.parse(parsed.data);
    const markdown = normalizeMarkdown(frontmatter.title, parsed.content);

    const outputPath = path.join(publicDir, "blog", `${slug}.md`);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, markdown, "utf8");

    if (frontmatter.draft) continue;

    manifest.push({
      ...frontmatter,
      slug,
      body: parsed.content.trim(),
      rawPath: `/blog/${slug}.md`,
      readingTime: readingTime(parsed.content).text
    });
  }

  manifest.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  await writeFile(
    path.join(generatedDir, "blog-manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8"
  );
}

async function syncDocs() {
  const files = await listMarkdownFiles(docsDir);

  for (const file of files) {
    const relative = path.relative(docsDir, file);

    if (relative === "meta.json") continue;

    const raw = await readFile(file, "utf8");
    const parsed = matter(raw);
    const frontmatter = docSchema.parse(parsed.data);
    const markdown = normalizeMarkdown(frontmatter.title, parsed.content);
    const outputPath = path.join(publicDir, "docs", relative);

    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, markdown, "utf8");
  }
}

async function main() {
  await resetGeneratedDirectories();
  await syncBlog();
  await syncDocs();
}

main().catch((error) => {
  console.error("[content:sync] failed");
  console.error(error);
  process.exit(1);
});
