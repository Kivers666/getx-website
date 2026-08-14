import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { sitePath } from "../site-path";

export const metadata: Metadata = {
  title: "关于 GetX｜得到 GetX 自习室",
  description: "了解得到 GetX 的成立背景、品牌愿景与联系方式。",
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <SiteHeader current="about" />

      <section className="about-hero">
        <p className="about-kicker">ABOUT GETX</p>
        <h1>GetX 共享空间</h1>
        <div className="about-hero-media">
          <img src={sitePath("/about-shared-space-v2.png")} alt="沙漏、书本、时钟与学习用品组成的宁静白色学习场景" />
        </div>
      </section>

      <section className="about-story" aria-label="得到 GetX 品牌介绍">
        <article className="about-copy">
          <p className="about-lead">2025 年，我们创立了 <b>得到 GetX</b>。<br />致力于打造城市中的共享制第三空间场景。</p>

          <p>这份想法，来自对城市日常生活的观察：在家、学校与办公室之外，人们仍然需要一个安静、稳定、随时可以进入状态的地方。</p>

          <p>我们从连锁自习室开始，把清晰的座位分区、舒适的环境、灵活的预约方式与长期可使用的会员服务放进同一个空间，让备考、阅读和深度工作都变得更简单。</p>

          <p>得到 GetX 不只是一张桌子。我们希望它成为人与目标之间的一段缓冲，也是城市生活中可以反复回来的第三空间。</p>

          <blockquote>给自己一个专注的位置，<br />让每一次坐下，都更接近目标。</blockquote>
        </article>

        <aside className="about-aside">
          <section className="about-info-card">
            <p>品牌信息</p>
            <dl>
              <div><dt>创立时间</dt><dd>2025 年</dd></div>
              <div><dt>核心产品</dt><dd>共享空间</dd></div>
              <div><dt>服务对象</dt><dd>学习者与深度工作者</dd></div>
            </dl>
          </section>

          <section className="about-contact-card" id="contact">
            <p>联系 GetX</p>
            <h2>一起创造更好的<br />城市专注空间</h2>
            <span>门店咨询、会员服务、品牌合作与媒体沟通，均可通过以下占位方式联系我们。</span>
            <div className="contact-row"><small>邮箱（占位）</small><a href="mailto:hello@getx.example">hello@getx.example</a></div>
            <div className="contact-row"><small>电话（占位）</small><a href="tel:4000002025">400-000-2025</a></div>
          </section>
        </aside>
      </section>

      <SiteFooter />
    </main>
  );
}
