import Link from "next/link";
import { Github } from "lucide-react";
import type { LinkItemType } from "fumadocs-ui/layouts/shared";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { source } from "@/lib/source";

const links: LinkItemType[] = [
  {
    text: "Blog",
    url: "/blog"
  },
  {
    text: "Docs",
    url: "/docs",
    active: "nested-url"
  },
  {
    type: "icon",
    text: "GitHub",
    label: "GitHub",
    icon: <Github className="size-4" />,
    url: "https://github.com/your-org/your-repo"
  }
];

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      links={links}
      githubUrl="https://github.com/your-org/your-repo"
      nav={{
        title: (
          <Link href="/" className="inline-flex items-center gap-2 font-semibold">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-zinc-950 text-xs font-bold text-white dark:bg-[color:var(--accent)] dark:text-zinc-950">
              M
            </span>
            MkSaaS Docs
          </Link>
        )
      }}
      searchToggle={{
        enabled: true
      }}
      themeSwitch={{
        enabled: true
      }}
    >
      {children}
    </DocsLayout>
  );
}
