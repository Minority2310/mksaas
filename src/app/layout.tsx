import type { Metadata } from "next";
import { RootProvider } from "fumadocs-ui/provider/next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MkSaaS Content Site",
    template: "%s | MkSaaS Content Site"
  },
  description: "使用 Next.js、Fumadocs 与 Cloudflare Workers 搭建的首页、博客与知识库内容站。",
  metadataBase: new URL("https://example.com")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <RootProvider
          search={{
            enabled: true,
            options: {
              api: "/api/search",
              type: "fetch",
              links: [
                ["首页", "/"],
                ["博客", "/blog"],
                ["知识库", "/docs"]
              ]
            }
          }}
          theme={{
            enabled: true,
            attribute: "class",
            defaultTheme: "system"
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
