import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { explorePages } from "../../site-data";
import { sitePath } from "../../site-path";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return explorePages.map(page => ({ slug: page.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = explorePages.find(item => item.slug === slug);
  return { title: `${page?.title ?? "产品与服务"}｜GetX`, description: page?.description };
}
export default async function ExplorePage({ params }: Props) {
  const { slug } = await params;
  const page = explorePages.find(item => item.slug === slug);
  if (!page) notFound();
  return <main><SiteHeader current="products" /><section className="v2-content-page"><p>产品与服务</p><h1>{page.title}</h1><span>{page.description}</span><a href={sitePath("/#products")}>返回产品与服务</a></section><SiteFooter /></main>;
}
