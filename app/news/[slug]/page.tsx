import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { formatNewsDate, getNewsCategoryLabel, newsItems } from "../../news-data";
import { sitePath } from "../../site-path";

type NewsDetailProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: NewsDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const item = newsItems.find((news) => news.slug === slug);
  if (!item) return { title: "资讯｜得到 GetX" };

  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const image = new URL(item.image, `${protocol}://${host}`).toString();
  const title = `${item.sample ? "示例｜" : ""}${item.title}｜得到 GetX`;

  return {
    title,
    description: item.summary,
    openGraph: { title, description: item.summary, images: [{ url: image, alt: item.title }] },
    twitter: { card: "summary_large_image", title, description: item.summary, images: [image] },
  };
}

export default async function NewsDetailPage({ params }: NewsDetailProps) {
  const { slug } = await params;
  const item = newsItems.find((news) => news.slug === slug);
  if (!item) notFound();
  const category = getNewsCategoryLabel(item.category);

  return (
    <main className="news-detail-page">
      <SiteHeader current="news" />

      <article className="news-detail-article">
        <nav className="news-detail-breadcrumb" aria-label="面包屑导航">
          <a href={sitePath("/")}>首页</a><span>›</span><a href={sitePath("/news")}>GetX 资讯</a><span>›</span><b>{category}</b>
        </nav>

        <header className="news-detail-heading">
          <p>{category}{item.sample && " · 示例"} · <time dateTime={item.publishedAt}>{formatNewsDate(item.publishedAt)}</time></p>
          <h1>{item.title}</h1>
          <span>{item.summary}</span>
        </header>

        <figure className="news-detail-cover">
          <img src={item.image} alt={item.title} />
        </figure>

        <div className="news-detail-body">
          <div>
            {item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {item.sample && <p className="news-detail-note">本文为页面预览示例。实际活动和门店信息请以 GetX 正式公告为准。</p>}
          </div>
        </div>

        <div className="news-detail-actions">
          <a className="module-view-all" href={sitePath("/news")}>返回资讯列表</a>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
