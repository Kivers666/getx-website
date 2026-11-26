import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { spaceSeriesNames } from "../site-data";
import { sitePath } from "../site-path";

export const metadata: Metadata = {
  title: "关于 GetX｜得到 GetX 自习室",
  description: "了解 GetX 的品牌起点、共享自习空间，以及创始人 Kivers。",
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <SiteHeader current="about" />

      <section className="v2-about-content" aria-labelledby="about-heading">
        <h1 id="about-heading">关于 GetX</h1>
        <img className="v2-about-banner" src={sitePath("/about-beijing.jpg")}
          alt="薄雾中的北京城市天际线" fetchPriority="high" />

        <div className="v2-about-columns">
          <div className="v2-about-intro">
            <p>2025 年，GetX 诞生于中国山东。我们从共享自习空间做起，为备考、阅读和深度工作提供一处安静、舒适的地方。</p>
            <p>从座位布局、桌椅到灯光，我们围绕长时间学习的需要来设计空间。{spaceSeriesNames.standard}适合日常学习与工作，{spaceSeriesNames.super}在共享空间之外还提供独立单间。</p>
            <p>愿每位用户在 GetX 有所得、有所获，最终成长为理想中的自己。</p>
          </div>
          <aside className="v2-about-company" aria-label="公司与创始人">
            <section className="v2-about-company-card" aria-labelledby="about-company-heading">
              <h2 id="about-company-heading">公司</h2>
              <dl>
                <div><dt>品牌</dt><dd>GetX</dd></div>
                <div><dt>成立时间</dt><dd>2025 年</dd></div>
                <div><dt>成立地</dt><dd>中国山东</dd></div>
                <div><dt>品牌业务</dt><dd>共享自习空间</dd></div>
              </dl>
            </section>
            <section className="v2-about-company-card" aria-labelledby="about-founder-heading">
              <h2 id="about-founder-heading">创始人</h2>
              <p className="v2-about-founder-name">Kivers</p>
            </section>
          </aside>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
