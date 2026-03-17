"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyPageButtonProps = {
  rawUrl: string;
  className?: string;
};

export function CopyPageButton({ rawUrl, className }: CopyPageButtonProps) {
  const [state, setState] = useState<"idle" | "success" | "error">("idle");
  const [pending, setPending] = useState(false);

  async function handleClick() {
    try {
      setPending(true);
      setState("idle");

      const response = await fetch(rawUrl, {
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch markdown: ${response.status}`);
      }

      const markdown = await response.text();
      await navigator.clipboard.writeText(markdown);
      setState("success");
      window.setTimeout(() => setState("idle"), 1800);
    } catch (error) {
      console.error(error);
      setState("error");
      window.setTimeout(() => setState("idle"), 2200);
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[color:var(--card-border)] px-4 py-2 text-sm font-medium transition hover:bg-white/70 disabled:cursor-not-allowed disabled:opacity-70 dark:hover:bg-white/8",
        className
      )}
    >
      {state === "success" ? <Check className="size-4" /> : <Copy className="size-4" />}
      {state === "success" ? "已复制" : state === "error" ? "复制失败" : "Copy Page"}
    </button>
  );
}
