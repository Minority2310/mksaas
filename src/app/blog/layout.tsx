import { MarketingShell } from "@/components/marketing-shell";

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <MarketingShell>{children}</MarketingShell>;
}
