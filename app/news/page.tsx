import type { Metadata } from "next";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { newsItems } from "../news-data";
import { sitePath } from "../site-path";

const title = "最新资讯｜得到 GetX";
const description = "查看得到 GetX 的品牌动态、会员服务、新店开业、全国门店与小程序资讯。";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: [] },
  twitter: { title, description, images: [] },
};

export default function NewsPage() {
  return (
    <main className="news-page">
      <SiteHeader />

      <section className="news-page-hero">
        <p>LATEST NEWS</p>
        <h1>最新资讯</h1>
        <span>记录 GetX 的空间、产品、服务与城市发展动态。</span>
      </section>

      <section className="news-article-grid" aria-label="GetX 资讯列表">
        {newsItems.map((item) => (
          <a className="news-article-card" href={sitePath(`/news/${item.slug}`)} key={item.slug}>
            <div className="news-article-meta"><span>{item.category}</span><b>{item.index}</b></div>
            <h2>{item.title}</h2>
            <p>{item.summary}</p>
          </a>
        ))}
      </section>

      <div className="news-page-back">
        <a className="module-view-all" href={sitePath("/")}>返回首页</a>
      </div>

      <SiteFooter />
    </main>
  );
}
