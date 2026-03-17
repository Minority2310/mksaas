import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { CopyPageButton } from "@/components/copy-page-button";
import { cn } from "@/lib/utils";

type PageActionsProps = {
  rawUrl: string;
  className?: string;
};

export function PageActions({ rawUrl, className }: PageActionsProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <CopyPageButton rawUrl={rawUrl} />
      <Link
        href={rawUrl}
        className="inline-flex items-center gap-2 rounded-full border border-[color:var(--card-border)] px-4 py-2 text-sm font-medium transition hover:bg-white/70 dark:hover:bg-white/8"
      >
        <FileText className="size-4" />
        Open Markdown
        <ArrowUpRight className="size-4" />
      </Link>
    </div>
  );
}
