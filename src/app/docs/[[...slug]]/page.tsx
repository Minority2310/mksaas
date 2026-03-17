import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { TOCItemType } from "fumadocs-core/toc";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/page";
import type { ComponentType } from "react";
import { PageActions } from "@/components/page-actions";
import { source } from "@/lib/source";

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug = [] } = await params;
  const page = source.getPage(slug);

  if (!page) {
    return {
      title: "Doc Not Found"
    };
  }

  return {
    title: page.data.title,
    description: page.data.description
  };
}

export default async function DocsCatchAllPage({ params }: PageProps) {
  const { slug = [] } = await params;
  const page = source.getPage(slug);

  if (!page) notFound();

  const loaded =
    "load" in page.data
      ? await (page.data.load as () => Promise<{ body: ComponentType; toc: TOCItemType[] }>)()
      : (page.data as { body: ComponentType; toc: TOCItemType[] });
  const Content = loaded.body;
  const rawUrl = `/docs/${slug.length > 0 ? slug.join("/") : "index"}.md`;

  return (
    <DocsPage toc={loaded.toc} full={false}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <PageActions rawUrl={rawUrl} className="my-6" />
      <DocsBody>
        <Content />
      </DocsBody>
    </DocsPage>
  );
}
