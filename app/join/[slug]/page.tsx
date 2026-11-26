import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { sitePath } from "../../site-path";

const pages = {
  team: { title: "加入团队", description: "招聘岗位、团队资料与申请方式将在确认后公布。" },
  "open-a-getx": { title: "开一家 GetX", description: "合作模式、流程与意向申请方式将在确认后公布。" },
} as const;
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return Object.keys(pages).map(slug => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug as keyof typeof pages];
  return { title: `${page?.title ?? "加入 GetX"}｜GetX`, description: page?.description };
}
export default async function JoinPage({ params }: Props) {
  const { slug } = await params;
  const page = pages[slug as keyof typeof pages];
  if (!page) notFound();
  return <main><SiteHeader current="join" /><section className="v2-content-page"><p>加入 GetX</p><h1>{page.title}</h1><span>{page.description}</span><a href={sitePath("/")}>返回首页</a></section><SiteFooter /></main>;
}
