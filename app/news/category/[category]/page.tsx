import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newsCategories } from "../../../site-data";
import NewsListing from "../../NewsListing";

type Props = { params: Promise<{ category: string }> };
const categories = newsCategories.filter(item => item.key !== "all");

export function generateStaticParams() {
  return categories.map(({ key }) => ({ category: key }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const item = categories.find(({ key }) => key === category);
  return { title: item ? `${item.label}｜GetX 资讯` : "GetX 资讯" };
}

export default async function NewsCategoryPage({ params }: Props) {
  const { category } = await params;
  if (!categories.some(({ key }) => key === category)) notFound();
  return <NewsListing category={category} />;
}
