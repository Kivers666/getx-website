"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  {
    eyebrow: "全国卓越连锁自习室品牌",
    title: (
      <>
        给自己一个，
        <br />
        专注的<span>位置</span>
      </>
    ),
    description:
      "得到 GetX 自习室，为备考、阅读与深度工作的人，提供安静、明亮、舒适的专注空间。",
    action: "寻找附近门店",
    note: "让每一次坐下，都更接近自己的目标",
    theme: "manifesto",
  },
  {
    eyebrow: "不同专注，适合不同座位",
    title: (
      <>
        选一张桌，
        <br />
        <span>此刻开始</span>
      </>
    ),
    description:
      "从开阔明亮的观景位，到更具包裹感的私密座位，按你的学习习惯选择适合的空间。",
    action: "查看自习空间",
    note: "页面展示得到 GetX 真实门店环境",
    theme: "space",
  },
  {
    eyebrow: "把目标交给一个更好的环境",
    title: (
      <>
        学习状态，
        <br />
        从进门<span>开始</span>
      </>
    ),
    description:
      "清爽的空间、清晰的座位分区与克制的环境设计，让你少一点分心，多一点完成。",
    action: "了解预约方式",
    note: "预约 · 到店 · 入座 · 专注",
    theme: "rhythm",
  },
] as const;

const features = [
  {
    index: "01",
    label: "沉浸自习区",
    title: "减少打扰，专心进入状态",
    copy: "分隔式座位保留个人边界，适合备考、刷题和长时间专注。",
    visual: "focus",
    image: "/getx-space-focus.jpg",
  },
  {
    index: "02",
    label: "观景自习区",
    title: "自然采光，让学习更舒展",
    copy: "临窗座位带来开阔视野，适合阅读、轻办公与日常学习。",
    visual: "window",
    image: "/getx-space-window.jpg",
  },
  {
    index: "03",
    label: "私密自习区",
    title: "需要安静时，多一点独立",
    copy: "更具包裹感的座位与帘体分隔，为持续专注提供一方安静空间。",
    visual: "private",
    image: "/getx-space-private.jpg",
  },
] as const;

type MenuKey = "locations" | "products" | "partner";

type CityLocation = {
  districts: string[];
  marker: { left: string; top: string };
};

type ProvinceLocation = {
  cities: Record<string, CityLocation>;
};

const locationData: Record<string, ProvinceLocation> = {
  北京市: {
    cities: {
      北京市: { districts: ["全部区域"], marker: { left: "59%", top: "42%" } },
    },
  },
  山东省: {
    cities: {
      淄博市: { districts: ["全部区域"], marker: { left: "48%", top: "48%" } },
      威海市: { districts: ["全部区域"], marker: { left: "75%", top: "34%" } },
    },
  },
  吉林省: {
    cities: {
      吉林市: { districts: ["全部区域"], marker: { left: "67%", top: "38%" } },
    },
  },
};

const productItems = ["空间产品", "设备产品", "AI规划KonwX", "增值服务"] as const;
const partnerItems = ["GetX合伙人", "加入GetX"] as const;

export default function Home() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const [selectedProvince, setSelectedProvince] = useState("北京市");
  const [selectedCity, setSelectedCity] = useState("北京市");
  const touchStart = useRef<number | null>(null);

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

  const chooseProvince = (province: string) => {
    setSelectedProvince(province);
    setSelectedCity(Object.keys(locationData[province].cities)[0]);
  };

  const selectedLocation =
    locationData[selectedProvince].cities[selectedCity] ??
    Object.values(locationData[selectedProvince].cities)[0];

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
            <img src="/getx-logo.png" alt="得到 GetX" />
          </a>

          <nav className="desktop-nav" aria-label="主导航">
            <button
              className={activeMenu === "locations" ? "is-active" : ""}
              type="button"
              aria-expanded={activeMenu === "locations"}
              onMouseEnter={() => setActiveMenu("locations")}
              onFocus={() => setActiveMenu("locations")}
              onClick={() => setActiveMenu((menu) => menu === "locations" ? null : "locations")}
            >空间位置</button>
            <button
              className={activeMenu === "products" ? "is-active" : ""}
              type="button"
              aria-expanded={activeMenu === "products"}
              onMouseEnter={() => setActiveMenu("products")}
              onFocus={() => setActiveMenu("products")}
              onClick={() => setActiveMenu((menu) => menu === "products" ? null : "products")}
            >产品</button>
            <a href="#about" onMouseEnter={() => setActiveMenu(null)}>关于 GetX</a>
            <button
              className={activeMenu === "partner" ? "is-active" : ""}
              type="button"
              aria-expanded={activeMenu === "partner"}
              onMouseEnter={() => setActiveMenu("partner")}
              onFocus={() => setActiveMenu("partner")}
              onClick={() => setActiveMenu((menu) => menu === "partner" ? null : "partner")}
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
              <div className="mega-inner location-menu">
                <section className="location-column">
                  <p className="mega-label">省 / 直辖市</p>
                  <div className="mega-options mega-options-primary">
                    {Object.keys(locationData).map((province) => (
                      <button
                        type="button"
                        className={selectedProvince === province ? "is-selected" : ""}
                        onMouseEnter={() => chooseProvince(province)}
                        onFocus={() => chooseProvince(province)}
                        onClick={() => chooseProvince(province)}
                        key={province}
                      >{province}<span aria-hidden="true">›</span></button>
                    ))}
                  </div>
                </section>

                <section className="location-column">
                  <p className="mega-label">城市</p>
                  <div className="mega-options mega-options-secondary">
                    {Object.keys(locationData[selectedProvince].cities).map((city) => (
                      <button
                        type="button"
                        className={selectedCity === city ? "is-selected" : ""}
                        onMouseEnter={() => setSelectedCity(city)}
                        onFocus={() => setSelectedCity(city)}
                        onClick={() => setSelectedCity(city)}
                        key={city}
                      >{city}<span aria-hidden="true">›</span></button>
                    ))}
                  </div>
                </section>

                <section className="region-column">
                  <div className="region-heading">
                    <div>
                      <p className="mega-label">区域</p>
                      <div className="region-list">
                        {selectedLocation.districts.map((district) => (
                          <button type="button" key={district}>{district}</button>
                        ))}
                      </div>
                    </div>
                    <a href="#reservation" onClick={() => setActiveMenu(null)}>查看全部门店 <span>↗</span></a>
                  </div>
                  <div className="map-card" aria-label={`${selectedCity}门店地图示意`}>
                    <div className="map-grid" />
                    <div className="map-water" />
                    <div className="map-pin" style={selectedLocation.marker}><i /></div>
                    <div className="map-caption"><b>{selectedCity}</b><span>GetX 门店地图示意</span></div>
                  </div>
                </section>
              </div>
            )}

            {activeMenu === "products" && (
              <div className="mega-inner mega-simple">
                <section>
                  <p className="mega-label">产品</p>
                  <div className="mega-link-list">
                    {productItems.map((item) => (
                      <a href="#spaces" onClick={() => setActiveMenu(null)} key={item}>{item}<span>↗</span></a>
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
              <p>北京 · 北京市</p>
              <p>山东 · 淄博市 / 威海市</p>
              <p>吉林 · 吉林市</p>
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
              {productItems.map((item) => <a href="#spaces" onClick={closeMobileMenu} key={item}>{item}</a>)}
            </div>
          </div>
          <a className="mobile-direct-link" href="#about" onClick={closeMobileMenu}>关于 GetX</a>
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
              className={`hero-slide hero-${slide.theme}`}
              key={slide.theme}
              aria-hidden={active !== index}
            >
              <div className="hero-content">
                <div className="hero-copy">
                  <p className="eyebrow"><i />{slide.eyebrow}</p>
                  <h1>{slide.title}</h1>
                  <p className="hero-description">{slide.description}</p>
                  <div className="hero-actions">
                    <a className="primary-button" href="#spaces" tabIndex={active === index ? 0 : -1}>
                      {slide.action}<b aria-hidden="true">↗</b>
                    </a>
                    <span>{slide.note}</span>
                  </div>
                </div>

                {slide.theme === "manifesto" && (
                  <div className="manifesto-art" aria-hidden="true">
                    <div className="orbit orbit-one" />
                    <div className="orbit orbit-two" />
                    <div className="x-mark">X</div>
                    <div className="art-caption">FOCUS STARTS<br />RIGHT HERE</div>
                  </div>
                )}

                {slide.theme === "space" && (
                  <div className="space-art" aria-hidden="true">
                    <img src="/getx-space-window.jpg" alt="" />
                    <div className="space-tag">观景自习区</div>
                    <div className="seat-badge"><b>V2</b><span>属于你的座位</span></div>
                  </div>
                )}

                {slide.theme === "rhythm" && (
                  <div className="rhythm-art" aria-hidden="true">
                    <div className="focus-frame"><img src="/getx-space-focus.jpg" alt="" /></div>
                    <div className="focus-time"><b>04:00</b><span>一段属于你的专注时间</span></div>
                    <div className="focus-note">少一点分心<br />多一点完成</div>
                  </div>
                )}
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
                aria-label={`第 ${index + 1} 张：${slide.eyebrow}`}
                aria-selected={active === index}
                className={active === index ? "is-active" : ""}
                onClick={() => goTo(index)}
                key={slide.theme}
              ><span /></button>
            ))}
          </div>
          <button type="button" onClick={() => goTo(active + 1)} aria-label="下一张">→</button>
        </div>
      </section>

      <section className="statement" aria-label="品牌理念">
        <p>得到 GetX · 全国卓越连锁自习室品牌</p>
        <h2>真正的改变，<br />往往从<span>坐下来</span>开始。</h2>
      </section>

      <section className="products" id="spaces">
        <div className="section-heading">
          <p className="section-kicker">EXPLORE THE SPACE</p>
          <h2>找到适合你的<br />专注位置</h2>
          <p>无论是备考、阅读还是深度工作，总有一张桌子适合你当下的状态。</p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.index}>
              <div className={`feature-visual visual-${feature.visual}`}>
                <span className="feature-index">{feature.index}</span>
                <img src={feature.image} alt={`${feature.label}实景`} />
                <span className="space-label">得到 GetX · {feature.label}</span>
              </div>
              <div className="feature-copy">
                <p>{feature.label}</p>
                <h3>{feature.title}</h3>
                <span>{feature.copy}</span>
                <a href="#reservation">了解更多 <b aria-hidden="true">→</b></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="membership" id="reservation">
        <div className="membership-copy">
          <p className="section-kicker">RESERVE A SEAT</p>
          <h2>选好门店，<br />预约你的座位</h2>
          <p>从查看附近门店，到选择适合的座位与时段，一次完成。到店后，直接进入自己的专注时间。</p>
          <a className="text-link" href="#about">查看门店与会员服务 <span>→</span></a>
        </div>
        <div className="device-scene" aria-hidden="true">
          <div className="halo" />
          <div className="laptop">
            <div className="laptop-screen">
              <img src="/getx-logo.png" alt="" />
              <p>今天，在哪里专注？</p>
              <div className="search-line"><span>搜索城市或附近门店</span><b>↗</b></div>
            </div>
            <div className="laptop-base" />
          </div>
          <div className="phone">
            <span className="phone-pill" />
            <small>09:41</small>
            <p>今日预约 · B12</p>
            <strong>沉浸自习区<br />18:30—22:30</strong>
            <div className="phone-progress"><i /></div>
            <button type="button">GO</button>
          </div>
        </div>
      </section>

      <section className="closing" id="about">
        <p>全国卓越连锁自习室品牌</p>
        <h2>得到 GetX<br />此刻开始</h2>
        <a className="primary-button" href="#top">回到开始 <b aria-hidden="true">↑</b></a>
      </section>

      <footer>
        <div className="footer-brand">
          <img src="/getx-logo.png" alt="得到 GetX" />
          <p>为每一个认真对待目标的人，提供安静、舒适的自习空间。</p>
        </div>
        <div className="footer-links">
          <div><p>空间</p><a href="#spaces">沉浸自习区</a><a href="#spaces">观景自习区</a><a href="#spaces">私密自习区</a></div>
          <div><p>门店</p><a href="#reservation">查找门店</a><a href="#reservation">座位预约</a><a href="#reservation">到店指引</a></div>
          <div><p>品牌</p><a href="#about">关于 GetX</a><a href="#about">合作咨询</a><a href="#about">加入我们</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 得到 GetX</span><span>让每一次坐下，都更接近目标</span></div>
      </footer>
    </main>
  );
}
