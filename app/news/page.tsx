import type { Metadata } from "next";
import NewsListing from "./NewsListing";

const title = "GetX 资讯｜得到 GetX";
const description = "查看 GetX 活动资讯、新店资讯、品牌动态与公益资讯。";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: [] },
  twitter: { title, description, images: [] },
};

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  return <NewsListing category={category} />;
}
