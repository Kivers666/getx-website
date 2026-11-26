"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { formatNewsDate, getNewsCategoryLabel, newsItems, type NewsCategory } from "../news-data";
import { newsCategories } from "../site-data";
import { sitePath } from "../site-path";

export default function HomeNewsSection() {
  const [category, setCategory] = useState<NewsCategory>("all");
  const [scroll, setScroll] = useState({ previous: false, next: false });
  const railRef = useRef<HTMLUListElement>(null);
  const visibleNews = newsItems.filter(item => category === "all" || item.category === category).slice(0, 6);

  const updateControls = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const previous = rail.scrollLeft > 1;
    const next = rail.scrollWidth - rail.clientWidth - rail.scrollLeft > 1;
    setScroll(current => current.previous === previous && current.next === next ? current : { previous, next });
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(updateControls);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [category, updateControls]);

  function move(direction: -1 | 1) {
    const rail = railRef.current;
    if (!rail || rail.children.length < 2) return;
    const first = rail.children[0].getBoundingClientRect().left;
    const second = rail.children[1].getBoundingClientRect().left;
    rail.scrollBy({ left: (second - first) * direction });
  }

  return (
    <section className="v2-news" id="news" aria-labelledby="news-heading">
      <header className="v2-centered-section-heading">
        <h2 id="news-heading">资讯中心</h2>
        <p className="v2-section-heading-en" lang="en">NEWS CENTER</p>
      </header>
      <div className="v2-news-toolbar">
        <div className="v2-news-categories" role="group" aria-label="资讯分类">
          {newsCategories.map(item => (
            <button type="button" key={item.key} className={category === item.key ? "is-active" : ""}
              aria-pressed={category === item.key} onClick={() => {
                if (category === item.key) return;
                railRef.current?.scrollTo({ left: 0, behavior: "instant" });
                setCategory(item.key);
              }}>
              {item.label}
            </button>
          ))}
        </div>
        <a className="v2-news-all" href={sitePath("/news")}>查看全部资讯</a>
      </div>
      {visibleNews.length > 0 ? (
        <>
          <ul className="news-carousel-rail" id="home-news-cards" ref={railRef} onScroll={updateControls} aria-label="近期资讯">
            {visibleNews.map(item => (
              <li key={item.slug}>
                <a className="news-carousel-card" href={sitePath(`/news/${item.slug}`)}>
                  <div className="news-card-image"><img src={item.image} alt="" loading="lazy" /></div>
                  <div className="news-card-copy">
                    <p className="home-news-meta">
                      {getNewsCategoryLabel(item.category)}{item.sample && " · 示例"}
                      <time dateTime={item.publishedAt}>{formatNewsDate(item.publishedAt)}</time>
                    </p>
                    <h3>{item.title}</h3>
                    <p className="home-news-summary">{item.summary}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          {(scroll.previous || scroll.next) && (
            <div className="module-carousel-controls" role="group" aria-label="滚动资讯卡片">
              <button type="button" aria-label="向左滑动资讯" aria-controls="home-news-cards" disabled={!scroll.previous} onClick={() => move(-1)}>←</button>
              <button type="button" aria-label="向右滑动资讯" aria-controls="home-news-cards" disabled={!scroll.next} onClick={() => move(1)}>→</button>
            </div>
          )}
        </>
      ) : <p className="v2-empty-news">该分类暂无资讯。</p>}
    </section>
  );
}
