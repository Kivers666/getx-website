import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { formatNewsDate, getNewsCategoryLabel, newsItems } from "../news-data";
import { newsCategories, newsCategoryHref } from "../site-data";
import { sitePath } from "../site-path";

export default function NewsListing({ category }: { category?: string }) {
  const selected = newsCategories.find(item => item.key === category) ?? newsCategories[0];
  const items = newsItems.filter(item => selected.key === "all" || item.category === selected.key);
  return (
    <main className="news-page">
      <SiteHeader current="news" />

      <section className="news-page-hero">
        <p>LATEST NEWS</p>
        <h1>GetX 资讯</h1>
        <span>记录 GetX 的空间、产品、服务与城市发展动态。</span>
      </section>

      <nav className="v2-news-categories v2-news-page-categories" aria-label="资讯分类">
        {newsCategories.map(item => (
          <a className={selected.key === item.key ? "is-active" : ""} aria-current={selected.key === item.key ? "page" : undefined}
            href={newsCategoryHref(item.key)} key={item.key}>{item.label}</a>
        ))}
      </nav>
      <section className="news-article-grid" aria-label="GetX 资讯列表">
        {items.map((item) => (
          <a className="news-article-card" href={sitePath(`/news/${item.slug}`)} key={item.slug}>
            <div className="news-article-meta">
              <span>{getNewsCategoryLabel(item.category)}{item.sample && " · 示例"}</span>
              <time dateTime={item.publishedAt}>{formatNewsDate(item.publishedAt)}</time>
            </div>
            <h2>{item.title}</h2>
            <p>{item.summary}</p>
          </a>
        ))}
        {!items.length && <p className="v2-empty-news">该分类暂无资讯。</p>}
      </section>

      <div className="news-page-back">
        <a className="module-view-all" href={sitePath("/")}>返回首页</a>
      </div>

      <SiteFooter />
    </main>
  );
}
