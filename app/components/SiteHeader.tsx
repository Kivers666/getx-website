"use client";

import { useState } from "react";
import LocationMegaMenu, { mobileLocationGroups } from "./LocationMegaMenu";
import { sitePath } from "../site-path";

const productLinks = [
  { label: "空间产品", href: sitePath("/products/spaces") },
  { label: "设备产品", href: sitePath("/products/equipment") },
] as const;

const plannedProducts = ["AI规划 KonwX", "增值服务"] as const;
const aboutLinks = [
  { label: "关于 GetX", href: sitePath("/about") },
  { label: "联系 GetX", href: sitePath("/about#contact") },
] as const;
const partnerItems = ["GetX 合伙人", "加入 GetX"] as const;
type MenuKey = "locations" | "products" | "about" | "partner";

type SiteHeaderProps = {
  current?: "locations" | "products" | "about" | "partner";
};

export default function SiteHeader({ current }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setMobileSection(null);
  };

  const menuButton = (key: MenuKey, label: string) => (
    <button
      className={`${current === key ? "is-current" : ""} ${activeMenu === key ? "is-active" : ""}`}
      type="button"
      aria-expanded={activeMenu === key}
      onMouseEnter={() => setActiveMenu(key)}
      onFocus={() => setActiveMenu(key)}
    >{label}</button>
  );

  return (
    <header
      className={`site-header secondary-site-header ${activeMenu ? "has-mega-menu" : ""}`}
      onMouseLeave={() => setActiveMenu(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActiveMenu(null);
      }}
    >
      <div className="nav-shell">
        <a className="brand" href={sitePath("/")} aria-label="得到 GetX 首页"><img src={sitePath("/getx-logo.png")} alt="得到 GetX" /></a>

        <nav className="desktop-nav" aria-label="主导航">
          {menuButton("locations", "空间位置")}
          {menuButton("products", "产品")}
          {menuButton("about", "关于 GetX")}
          {menuButton("partner", "合作加入")}
        </nav>

        <div className="account-area" onMouseEnter={() => setActiveMenu(null)}>
          <button className="login-button" type="button"><span className="login-dot" aria-hidden="true" />登录</button>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((open) => !open);
              if (menuOpen) setMobileSection(null);
            }}
          ><span /><span /></button>
        </div>
      </div>

      {activeMenu && <div className="page-backdrop" aria-hidden="true" />}
      {activeMenu && (
        <div className="mega-menu" aria-label="导航展开菜单">
          {activeMenu === "locations" && (
            <LocationMegaMenu allStoresHref={sitePath("/#reservation")} onNavigate={() => setActiveMenu(null)} />
          )}

          {activeMenu === "products" && (
            <div className="mega-inner mega-simple secondary-simple-menu">
              <section>
                <p className="mega-label">产品</p>
                <div className="mega-link-list">
                  {productLinks.map((item) => <a href={item.href} key={item.href}>{item.label}<span>↗</span></a>)}
                  {plannedProducts.map((item) => <button type="button" key={item}>{item}<small>规划中</small></button>)}
                </div>
              </section>
            </div>
          )}

          {activeMenu === "about" && (
            <div className="mega-inner mega-simple secondary-simple-menu">
              <section>
                <p className="mega-label">关于 GetX</p>
                <div className="mega-link-list">
                  {aboutLinks.map((item) => <a href={item.href} key={item.href}>{item.label}<span>↗</span></a>)}
                </div>
              </section>
            </div>
          )}

          {activeMenu === "partner" && (
            <div className="mega-inner mega-simple secondary-simple-menu">
              <section>
                <p className="mega-label">合作加入</p>
                <div className="mega-link-list">
                  {partnerItems.map((item) => <button type="button" key={item}>{item}<small>内容规划中</small></button>)}
                </div>
              </section>
            </div>
          )}
        </div>
      )}

      <div className={`mobile-menu secondary-mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <div className="mobile-nav-group">
          <button className={`mobile-nav-trigger ${current === "locations" ? "is-current" : ""}`} type="button" aria-expanded={mobileSection === "locations"} onClick={() => setMobileSection((section) => section === "locations" ? null : "locations")}><span>空间位置</span><b>{mobileSection === "locations" ? "−" : "＋"}</b></button>
          <div className={`mobile-submenu secondary-location-mobile ${mobileSection === "locations" ? "is-open" : ""}`}>
            {mobileLocationGroups.map((group) => <div key={group.region}><p>{group.region}</p>{group.stores.map((store) => <a href={store.href} onClick={closeMobileMenu} key={store.href}>{store.name} · {store.meta}</a>)}</div>)}
          </div>
        </div>

        <div className="mobile-nav-group">
          <button className={`mobile-nav-trigger ${current === "products" ? "is-current" : ""}`} type="button" aria-expanded={mobileSection === "products"} onClick={() => setMobileSection((section) => section === "products" ? null : "products")}><span>产品</span><b>{mobileSection === "products" ? "−" : "＋"}</b></button>
          <div className={`mobile-submenu ${mobileSection === "products" ? "is-open" : ""}`}>
            {productLinks.map((item) => <a href={item.href} onClick={closeMobileMenu} key={item.href}>{item.label}</a>)}
            {plannedProducts.map((item) => <p key={item}>{item} · 规划中</p>)}
          </div>
        </div>

        <div className="mobile-nav-group">
          <button className={`mobile-nav-trigger ${current === "about" ? "is-current" : ""}`} type="button" aria-expanded={mobileSection === "about"} onClick={() => setMobileSection((section) => section === "about" ? null : "about")}><span>关于 GetX</span><b>{mobileSection === "about" ? "−" : "＋"}</b></button>
          <div className={`mobile-submenu ${mobileSection === "about" ? "is-open" : ""}`}>{aboutLinks.map((item) => <a href={item.href} onClick={closeMobileMenu} key={item.href}>{item.label}</a>)}</div>
        </div>

        <div className="mobile-nav-group">
          <button className={`mobile-nav-trigger ${current === "partner" ? "is-current" : ""}`} type="button" aria-expanded={mobileSection === "partner"} onClick={() => setMobileSection((section) => section === "partner" ? null : "partner")}><span>合作加入</span><b>{mobileSection === "partner" ? "−" : "＋"}</b></button>
          <div className={`mobile-submenu ${mobileSection === "partner" ? "is-open" : ""}`}>{partnerItems.map((item) => <p key={item}>{item} · 内容规划中</p>)}</div>
        </div>
        <button className="mobile-login" type="button">登录 / 注册</button>
      </div>
    </header>
  );
}
