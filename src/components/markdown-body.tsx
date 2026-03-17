import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

type MarkdownBodyProps = {
  markdown: string;
};

export function MarkdownBody({ markdown }: MarkdownBodyProps) {
  return (
    <div className="prose-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, [rehypeAutolinkHeadings, { behavior: "wrap" }]]}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
