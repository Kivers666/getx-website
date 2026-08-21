"use client";

import { useEffect, useRef, useState } from "react";
import {
  AirVent,
  Armchair,
  GlassWater,
  LampDesk,
  Microwave,
  MoveVertical,
  Printer,
  Table2,
  Wind,
} from "lucide-react";
import LocationMegaMenu from "./components/LocationMegaMenu";
import SiteFooter from "./components/SiteFooter";
import { newsItems } from "./news-data";
import { sitePath } from "./site-path";

const slides = [
  {
    image: sitePath("/home-hero-1.jpg"),
    label: "学习与工作，本可以更舒适。",
    description: "在 GetX SPACE，舒适的环境让你放松身心，自在投入。",
  },
  {
    image: sitePath("/home-hero-2.jpg"),
    label: "极佳的环境，让专注自然发生。",
    description: "GetX 舒适的环境，让你更专注，效率自然提升。",
  },
  {
    image: sitePath("/home-hero-3.jpg"),
    label: "关于体验，我们从不妥协。",
    description: "从选址、设计到服务，每一个细节都反复打磨，只为给你最好的体验。",
  },
] as const;

const productModules = [
  {
    title: "专注空间",
    description: "以舒适桌椅、科学光线与清新空气，建立安静稳定的专注环境。",
    images: [
      { src: sitePath("/product-focus-space.png"), label: "", position: "center" },
      { src: sitePath("/getx-space-focus.jpg"), label: "", position: "center" },
      { src: sitePath("/getx-space-window.jpg"), label: "", position: "center" },
    ],
    features: [
      { icon: Armchair, name: "西昊人体工学椅" },
      { icon: Table2, name: "环保级宽大桌子" },
      { icon: LampDesk, name: "超国标无极调节台灯" },
      { icon: Wind, name: "戴森空气净化器" },
    ],
  },
  {
    title: "独立空间",
    description: "真正封闭的单人空间，兼顾长时学习、会议与面试等需求。",
    images: [
      { src: sitePath("/product-private-room-v2.png"), label: "", position: "center" },
      { src: sitePath("/product-private-room-v3.png"), label: "", position: "center" },
      { src: sitePath("/product-private-room-v4.png"), label: "", position: "center" },
    ],
    features: [
      { icon: Armchair, name: "西昊人体工学椅" },
      { icon: MoveVertical, name: "电动升降桌" },
      { icon: LampDesk, name: "超国标无极调节台灯" },
      { icon: AirVent, name: "新风温控系统" },
    ],
  },
  {
    title: "公共空间",
    description: "打印、饮水、简餐与休息功能齐备，让学习间隙轻松补充能量。",
    images: [
      { src: sitePath("/product-public-space-v2.png"), label: "", position: "center" },
      { src: sitePath("/product-public-space-v3.png"), label: "", position: "center" },
      { src: sitePath("/product-public-space-v4.png"), label: "", position: "center" },
    ],
    features: [
      { icon: Printer, name: "惠普打印机" },
      { icon: Microwave, name: "美的冰箱微波炉" },
      { icon: GlassWater, name: "品牌饮水机" },
      { icon: Table2, name: "宽大舒适就餐桌" },
    ],
  },
  {
    title: "空间设备",
    description: "逐件了解 GetX 空间内的核心设备配置。",
    images: [
      { src: sitePath("/product-equipment-chair.png"), label: "西昊人体工学椅", position: "72% center" },
      { src: sitePath("/product-equipment-purifier.png"), label: "戴森空气净化器", position: "72% center" },
      { src: sitePath("/product-equipment-printer.png"), label: "惠普打印机", position: "60% center" },
      { src: sitePath("/product-equipment-standing-desk.png"), label: "电动升降桌", position: "50% center" },
      { src: sitePath("/product-equipment-lamp.png"), label: "超国标无极调节台灯", position: "42% center" },
    ],
    features: [
      { icon: Armchair, name: "西昊人体工学椅" },
      { icon: Wind, name: "戴森空气净化器" },
      { icon: Printer, name: "惠普打印机" },
      { icon: MoveVertical, name: "电动升降桌" },
      { icon: LampDesk, name: "超国标无极调节台灯" },
    ],
  },
] as const;

type MenuKey = "locations" | "products" | "about" | "partner";

const productItems = [
  { label: "空间产品", href: sitePath("/products/spaces") },
  { label: "设备产品", href: sitePath("/products/equipment") },
  { label: "AI规划KonwX", href: "#spaces" },
  { label: "增值服务", href: "#spaces" },
] as const;
const aboutItems = [
  { label: "关于 GetX", href: sitePath("/about") },
  { label: "联系 GetX", href: sitePath("/about#contact") },
] as const;
const partnerItems = ["GetX合伙人", "加入GetX"] as const;

function ProductModuleCard({
  product,
  featured = false,
}: {
  product: (typeof productModules)[number];
  featured?: boolean;
}) {
  const [imageActive, setImageActive] = useState(0);
  const imageTouchStart = useRef<number | null>(null);
  const goToImage = (nextIndex: number) => setImageActive((nextIndex + product.images.length) % product.images.length);

  return (
    <article className={`product-module-card ${featured ? "is-featured" : ""} ${product.title === "空间设备" ? "is-equipment" : ""}`}>
      <div className="product-module-copy">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <ul>
          {product.features.map((feature) => {
            const FeatureIcon = feature.icon;
            return (
              <li key={feature.name}>
                <span className="product-feature-symbol" aria-hidden="true">
                  <FeatureIcon size={22} strokeWidth={1.55} />
                </span>
                <strong>{feature.name}</strong>
              </li>
            );
          })}
        </ul>
      </div>
      <div
        className="product-module-media"
        aria-roledescription="轮播图"
        aria-label={`${product.title}图片`}
        onTouchStart={(event) => { imageTouchStart.current = event.changedTouches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => {
          const start = imageTouchStart.current;
          const end = event.changedTouches[0]?.clientX;
          if (start !== null && end !== undefined && Math.abs(start - end) > 36) {
            goToImage(imageActive + (start > end ? 1 : -1));
          }
          imageTouchStart.current = null;
        }}
      >
        <div className="product-module-image-track" style={{ transform: `translateX(-${imageActive * 100}%)` }}>
          {product.images.map((image, imageIndex) => (
            <figure key={`${product.title}-${image.src}-${imageIndex}`}>
              <img
                src={image.src}
                alt={image.label || `${product.title}空间图片 ${imageIndex + 1}`}
                loading="lazy"
                decoding="async"
                aria-hidden={imageActive !== imageIndex}
                style={{ objectPosition: image.position }}
              />
              {image.label ? <figcaption>{image.label}</figcaption> : null}
            </figure>
          ))}
        </div>
        <div className="product-module-controls">
          <button type="button" onClick={() => goToImage(imageActive - 1)} aria-label={`${product.title}上一张图片`}>←</button>
          <div role="tablist" aria-label={`${product.title}图片选择`}>
            {product.images.map((image, imageIndex) => (
              <button
                type="button"
                role="tab"
                aria-label={`第 ${imageIndex + 1} 张`}
                aria-selected={imageActive === imageIndex}
                className={imageActive === imageIndex ? "is-active" : ""}
                onClick={() => goToImage(imageIndex)}
                key={`${image.src}-${imageIndex}-dot`}
              />
            ))}
          </div>
          <button type="button" onClick={() => goToImage(imageActive + 1)} aria-label={`${product.title}下一张图片`}>→</button>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [active, setActive] = useState(0);
  const [newsActive, setNewsActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const touchStart = useRef<number | null>(null);
  const newsRail = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % slides.length),
      6200,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const closeMenus = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMenuOpen(false);
        setMobileSection(null);
      }
    };
    window.addEventListener("keydown", closeMenus);
    return () => window.removeEventListener("keydown", closeMenus);
  }, []);

  const goTo = (index: number) => {
    setActive((index + slides.length) % slides.length);
  };

  const goToNews = (index: number) => {
    const pageCount = Math.max(1, newsItems.length - 2);
    const next = (index + pageCount) % pageCount;
    setNewsActive(next);
    const rail = newsRail.current;
    const card = rail?.children[next] as HTMLElement | undefined;
    if (rail && card) rail.scrollTo({ left: card.offsetLeft - rail.offsetLeft, behavior: "smooth" });
  };

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setMobileSection(null);
  };

  return (
    <main>
      <header
        className={`site-header ${activeMenu ? "has-mega-menu" : ""}`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="nav-shell">
          <a className="brand" href="#top" aria-label="得到 GetX 首页">
            <img src={sitePath("/getx-logo.png")} alt="得到 GetX" />
          </a>

          <nav className="desktop-nav" aria-label="主导航">
            <button
              className={activeMenu === "locations" ? "is-active" : ""}
              type="button"
              aria-expanded={activeMenu === "locations"}
              onMouseEnter={() => setActiveMenu("locations")}
              onFocus={() => setActiveMenu("locations")}
              onClick={() => setActiveMenu("locations")}
            >空间位置</button>
            <button
              className={activeMenu === "products" ? "is-active" : ""}
              type="button"
              aria-expanded={activeMenu === "products"}
              onMouseEnter={() => setActiveMenu("products")}
              onFocus={() => setActiveMenu("products")}
              onClick={() => setActiveMenu("products")}
            >产品</button>
            <button
              className={activeMenu === "about" ? "is-active" : ""}
              type="button"
              aria-expanded={activeMenu === "about"}
              onMouseEnter={() => setActiveMenu("about")}
              onFocus={() => setActiveMenu("about")}
              onClick={() => setActiveMenu("about")}
            >关于 GetX</button>
            <button
              className={activeMenu === "partner" ? "is-active" : ""}
              type="button"
              aria-expanded={activeMenu === "partner"}
              onMouseEnter={() => setActiveMenu("partner")}
              onFocus={() => setActiveMenu("partner")}
              onClick={() => setActiveMenu("partner")}
            >合作加入</button>
          </nav>

          <div className="account-area" onMouseEnter={() => setActiveMenu(null)}>
            <button className="login-button" type="button">
              <span className="login-dot" aria-hidden="true" />
              登录
            </button>
            <button
              className="menu-button"
              type="button"
              aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((open) => !open);
                if (menuOpen) setMobileSection(null);
              }}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {activeMenu && <div className="page-backdrop" aria-hidden="true" />}

        {activeMenu && (
          <div className="mega-menu" aria-label="导航展开菜单">
            {activeMenu === "locations" && (
              <LocationMegaMenu allStoresHref="#reservation" onNavigate={() => setActiveMenu(null)} />
            )}

            {activeMenu === "products" && (
              <div className="mega-inner mega-simple">
                <section>
                  <p className="mega-label">产品</p>
                  <div className="mega-link-list">
                    {productItems.map((item) => (
                      <a href={item.href} onClick={() => setActiveMenu(null)} key={item.label}>{item.label}<span>↗</span></a>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activeMenu === "about" && (
              <div className="mega-inner mega-simple">
                <section>
                  <p className="mega-label">关于 GetX</p>
                  <div className="mega-link-list">
                    {aboutItems.map((item) => (
                      <a href={item.href} onClick={() => setActiveMenu(null)} key={item.href}>{item.label}<span>↗</span></a>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activeMenu === "partner" && (
              <div className="mega-inner mega-simple">
                <section>
                  <p className="mega-label">合作加入</p>
                  <div className="mega-link-list">
                    {partnerItems.map((item) => (
                      <a href="#about" onClick={() => setActiveMenu(null)} key={item}>{item}<span>↗</span></a>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        )}

        <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
          <div className="mobile-nav-group">
            <button
              className="mobile-nav-trigger"
              type="button"
              aria-expanded={mobileSection === "locations"}
              onClick={() => setMobileSection((section) => section === "locations" ? null : "locations")}
            ><span>空间位置</span><b>{mobileSection === "locations" ? "−" : "＋"}</b></button>
            <div className={`mobile-submenu ${mobileSection === "locations" ? "is-open" : ""}`}>
              <p>北京 · 北京市（海淀区）</p>
              <p>山东 · 淄博市（张店区 · 一店 / 二店）</p>
              <p>山东 · 威海市（环翠区）/ 济南市（历城区）</p>
              <p>吉林 · 吉林市（船营区）</p>
              <p>湖北 · 武汉市（富华大厦店 · 区域待确认）</p>
              <a href="#reservation" onClick={closeMobileMenu}>查看门店与地图 →</a>
            </div>
          </div>
          <div className="mobile-nav-group">
            <button
              className="mobile-nav-trigger"
              type="button"
              aria-expanded={mobileSection === "products"}
              onClick={() => setMobileSection((section) => section === "products" ? null : "products")}
            ><span>产品</span><b>{mobileSection === "products" ? "−" : "＋"}</b></button>
            <div className={`mobile-submenu ${mobileSection === "products" ? "is-open" : ""}`}>
              {productItems.map((item) => <a href={item.href} onClick={closeMobileMenu} key={item.label}>{item.label}</a>)}
            </div>
          </div>
          <div className="mobile-nav-group">
            <button
              className="mobile-nav-trigger"
              type="button"
              aria-expanded={mobileSection === "about"}
              onClick={() => setMobileSection((section) => section === "about" ? null : "about")}
            ><span>关于 GetX</span><b>{mobileSection === "about" ? "−" : "＋"}</b></button>
            <div className={`mobile-submenu ${mobileSection === "about" ? "is-open" : ""}`}>
              {aboutItems.map((item) => <a href={item.href} onClick={closeMobileMenu} key={item.href}>{item.label}</a>)}
            </div>
          </div>
          <div className="mobile-nav-group">
            <button
              className="mobile-nav-trigger"
              type="button"
              aria-expanded={mobileSection === "partner"}
              onClick={() => setMobileSection((section) => section === "partner" ? null : "partner")}
            ><span>合作加入</span><b>{mobileSection === "partner" ? "−" : "＋"}</b></button>
            <div className={`mobile-submenu ${mobileSection === "partner" ? "is-open" : ""}`}>
              {partnerItems.map((item) => <a href="#about" onClick={closeMobileMenu} key={item}>{item}</a>)}
            </div>
          </div>
          <button className="mobile-login" type="button">登录 / 注册</button>
        </div>
      </header>

      <section
        className="hero"
        id="top"
        aria-roledescription="轮播图"
        aria-label="得到 GetX 重点内容"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        onTouchStart={(event) => {
          touchStart.current = event.changedTouches[0]?.clientX ?? null;
          setPaused(true);
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const end = event.changedTouches[0]?.clientX;
          if (start !== null && end !== undefined && Math.abs(start - end) > 44) {
            goTo(active + (start > end ? 1 : -1));
          }
          touchStart.current = null;
          setPaused(false);
        }}
      >
        <div className="slides-track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {slides.map((slide, index) => (
            <article
              className="hero-slide hero-image-slide"
              key={slide.image}
              aria-hidden={active !== index}
            >
              <div className="hero-banner-frame">
                <div className="hero-artwork">
                  <img src={slide.image} alt={slide.label} />
                </div>
                <div className="mobile-hero-copy">
                  <h1>{slide.label}</h1>
                  <p>{slide.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="carousel-controls">
          <button type="button" onClick={() => goTo(active - 1)} aria-label="上一张">←</button>
          <div className="carousel-dots" role="tablist" aria-label="选择轮播内容">
            {slides.map((slide, index) => (
              <button
                type="button"
                role="tab"
                aria-label={`第 ${index + 1} 张：${slide.label}`}
                aria-selected={active === index}
                className={active === index ? "is-active" : ""}
                onClick={() => goTo(index)}
                key={slide.image}
              ><span /></button>
            ))}
          </div>
          <button type="button" onClick={() => goTo(active + 1)} aria-label="下一张">→</button>
        </div>
      </section>

      <section className="brand-story" aria-label="GetX 品牌故事">
        <header className="homepage-section-heading">
          <h2>关于 GetX</h2>
          <p>About GetX</p>
        </header>
        <div className="brand-story-frame">
          <div className="brand-story-copy">
            <div className="brand-story-title">
              <h3>品牌故事</h3>
              <span aria-hidden="true" />
              <p>GetX Story</p>
            </div>
            <div className="brand-story-text">
              <p>2025 年，GetX 诞生于中国山东省。</p>
              <p>GetX 怀揣着对于极致空间体验与设计美学的梦想，打造城市中的第三空间。</p>
              <p>愿每位用户在 GetX 有所得、有所获，最终成长为理想中的自己。</p>
              <p>得到，此刻开始</p>
              <strong>Start now. Get more.</strong>
            </div>
          </div>
          <div className="brand-story-visual" aria-hidden="true">
            <img
              src={sitePath("/home-brand-mark-generated.png")}
              alt=""
              width={1254}
              height={1254}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
        <a className="module-view-all" href={sitePath("/about")}>查看全部</a>
      </section>

      <section className="homepage-image-module product-overview" id="spaces" aria-label="GetX 产品介绍">
        <header className="homepage-section-heading">
          <h2>产品</h2>
          <p>PRODUCTS</p>
        </header>
        <div className="product-module-grid">
          {productModules.map((product) => (
            <ProductModuleCard product={product} key={product.title} />
          ))}
        </div>
        <a className="module-view-all" href={sitePath("/products/spaces")}>查看全部</a>
      </section>

      <section className="homepage-image-module latest-news" id="news" aria-label="GetX 最新资讯">
        <header className="homepage-section-heading">
          <h2>最新资讯</h2>
          <p>LATEST NEWS</p>
        </header>
        <div className="functional-carousel news-carousel">
          <div
            className="news-carousel-rail"
            ref={newsRail}
            onScroll={() => {
              const rail = newsRail.current;
              const first = rail?.firstElementChild as HTMLElement | null;
              if (rail && first) setNewsActive(Math.min(newsItems.length - 3, Math.round(rail.scrollLeft / (first.offsetWidth + 20))));
            }}
          >
            {newsItems.map((news) => (
              <a className="news-carousel-card" href={sitePath(`/news/${news.slug}`)} key={news.slug} aria-label={`阅读资讯：${news.title}`}>
                <div className="news-card-image">
                  <img src={news.image} alt="" loading="lazy" decoding="async" />
                  <span>{news.index}</span>
                </div>
                <div className="news-card-copy">
                  <p>{news.eyebrow}</p>
                  <h3>{news.title}</h3>
                  <span>查看详情 →</span>
                </div>
              </a>
            ))}
          </div>
          <div className="module-carousel-controls" aria-label="资讯轮播控制">
            <button type="button" onClick={() => goToNews(newsActive - 1)} aria-label="上一条资讯">←</button>
            <div className="module-carousel-dots" role="tablist" aria-label="选择资讯">
              {Array.from({ length: Math.max(1, newsItems.length - 2) }, (_, index) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={newsActive === index}
                  aria-label={`第 ${index + 1} 组资讯`}
                  className={newsActive === index ? "is-active" : ""}
                  onClick={() => goToNews(index)}
                  key={`news-page-${index}`}
                />
              ))}
            </div>
            <button type="button" onClick={() => goToNews(newsActive + 1)} aria-label="下一条资讯">→</button>
          </div>
        </div>
        <a className="module-view-all" href={sitePath("/news")}>查看全部</a>
      </section>

      <SiteFooter />
    </main>
  );
}
