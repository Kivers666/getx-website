import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { sitePath } from "./site-path";

const title = "GetX 自习室｜此刻开始";
const description = "GetX，全国卓越连锁自习室品牌，为备考、阅读与深度工作提供安静舒适的专注空间。";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const socialImage = new URL(sitePath("/og.png?v=wordmark"), origin).toString();

  return {
    title,
    description,
    icons: {
      icon: { url: sitePath("/getx-wordmark.svg"), type: "image/svg+xml" },
      shortcut: { url: sitePath("/getx-wordmark.svg"), type: "image/svg+xml" },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: origin,
      images: [{ url: socialImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
