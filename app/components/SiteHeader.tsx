"use client";

import { useEffect, useRef, useState } from "react";
import LocationMegaMenu from "./LocationMegaMenu";
import { joinLinks, locationData, newsCategories, newsCategoryHref, primaryNav, productSections, type NavItem } from "../site-data";
import { sitePath } from "../site-path";
import "./site-header-immersive.css";

type MenuKey = (typeof primaryNav)[number]["key"];
type DropdownKey = Exclude<MenuKey, "about">;

export default function SiteHeader({ current, immersive = false }: { current?: MenuKey; immersive?: boolean }) {
  const [active, setActive] = useState<DropdownKey | null>(null);
  const [second, setSecond] = useState<NavItem>(productSections[0]);
  const [selectedThird, setSelectedThird] = useState<NavItem | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileRoot, setMobileRoot] = useState<DropdownKey | null>(null);
  const [mobileTrail, setMobileTrail] = useState<NavItem[]>([]);
  const [mobileProvince, setMobileProvince] = useState<string | null>(null);
  const [mobileCity, setMobileCity] = useState<string | null>(null);
  const [mobileDistrict, setMobileDistrict] = useState<string | null>(null);
  const [heroBehindHeader, setHeroBehindHeader] = useState(true);
  const headerRef = useRef<HTMLElement>(null);
  const desktopTrigger = useRef<HTMLButtonElement>(null);
  const desktopPanel = useRef<HTMLDivElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const third = selectedThird ?? second.children?.[0];
  const overHero = immersive && heroBehindHeader;
  const menuOpen = active !== null || mobileOpen;

  useEffect(() => {
    if (!immersive) return;

    const hero = document.getElementById("top");
    const header = headerRef.current;
    if (!hero || !header) return;

    const update = () => {
      setHeroBehindHeader(hero.getBoundingClientRect().bottom > header.getBoundingClientRect().bottom + 1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [immersive]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (desktopPanel.current?.contains(document.activeElement)) desktopTrigger.current?.focus();
      if (mobileOpen) mobileTrigger.current?.focus();
      setActive(null);
      setMobileOpen(false);
      setMobileRoot(null);
      setMobileTrail([]);
      setMobileProvince(null);
      setMobileCity(null);
      setMobileDistrict(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  function openDropdown(key: DropdownKey, trigger: HTMLButtonElement, focusPanel = false) {
    desktopTrigger.current = trigger;
    if (active !== key) {
      setActive(key);
      setSecond(productSections[0]);
      setSelectedThird(null);
    }
    if (focusPanel) {
      requestAnimationFrame(() => desktopPanel.current?.querySelector<HTMLElement>("button, a[href]")?.focus());
    }
  }

  function chooseProductSection(item: NavItem) {
    if (second === item) return;
    setSecond(item);
    setSelectedThird(null);
  }

  function focusNextMenuColumn(item: HTMLButtonElement) {
    requestAnimationFrame(() => item.parentElement?.nextElementSibling?.querySelector<HTMLElement>("button, a[href]")?.focus());
  }

  const closeMobile = () => { setMobileOpen(false); setMobileRoot(null); setMobileTrail([]); setMobileProvince(null); setMobileCity(null); setMobileDistrict(null); };
  const currentMobileItems = mobileRoot === "products" ? (mobileTrail.at(-1)?.children ?? productSections) : [];

  return <header ref={headerRef}
    className={`site-header${menuOpen ? " has-menu-surface" : ""}${immersive ? " site-header-immersive" : ""}${overHero ? " is-over-hero" : ""}`}
    onMouseLeave={() => setActive(null)}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActive(null); }}>
    <svg className="site-header-logo-filter" width="0" height="0" aria-hidden="true">
      <filter id="getx-immersive-logo" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.2296 -.7724 -.078 0 1.03" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
    </svg>
    <div className="nav-shell">
      <a className="brand" href={sitePath("/")} aria-label="GetX 首页"><img src={sitePath("/getx-logo.png")} alt="GetX" /></a>
      <nav className="desktop-nav" aria-label="主导航">
        {primaryNav.map((item) => {
          if (item.key === "about") {
            return <a key={item.key} href={item.href} aria-current={current === "about" ? "page" : undefined}
              className={!active && current === "about" ? "is-current" : ""}
              onMouseEnter={() => setActive(null)} onFocus={() => setActive(null)}>{item.label}</a>;
          }

          const { key, label } = item;
          return <button key={key} type="button" aria-expanded={active === key}
            aria-controls={active === key ? "desktop-nav-panel" : undefined}
            className={(active ?? current) === key ? "is-active" : ""}
            onMouseEnter={(event) => openDropdown(key, event.currentTarget)}
            onClick={(event) => openDropdown(key, event.currentTarget, event.detail === 0)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowDown") return;
              event.preventDefault();
              openDropdown(key, event.currentTarget, true);
            }}>{label}</button>;
        })}
      </nav>
      <div className="account-area" onMouseEnter={() => setActive(null)}>
        <button className="login-button" type="button" aria-label="登录">
          <span className="login-dot" aria-hidden="true" /><span className="login-label">登录</span>
        </button>
        <button ref={mobileTrigger} className="menu-button" type="button" aria-label={mobileOpen ? "关闭菜单" : "打开菜单"} aria-expanded={mobileOpen}
          onClick={() => mobileOpen ? closeMobile() : setMobileOpen(true)}><span /><span /></button>
      </div>
    </div>
    {menuOpen && <div className="page-backdrop" aria-hidden="true" />}
    {active && <div ref={desktopPanel} id="desktop-nav-panel" className="mega-menu" aria-label="导航展开菜单">
      {active === "products" && <div className="mega-inner v2-product-menu">
        <div className="v2-menu-col" aria-label="产品与服务二级导航">
          {productSections.map(item => (
            <button type="button" key={item.label} className={second === item ? "is-selected" : ""}
              aria-expanded={second === item}
              onMouseEnter={() => chooseProductSection(item)} onFocus={() => chooseProductSection(item)}
              onClick={(event) => {
                chooseProductSection(item);
                if (event.detail === 0) focusNextMenuColumn(event.currentTarget);
              }}>{item.label}<span aria-hidden="true">›</span></button>
          ))}
        </div>
        <div className="v2-menu-col" aria-label={`${second.label}三级导航`}>
          {second.children?.map(item => item.children?.length ? (
            <button type="button" key={item.label} className={third === item ? "is-selected" : ""}
              aria-expanded={third === item} onMouseEnter={() => setSelectedThird(item)} onFocus={() => setSelectedThird(item)}
              onClick={(event) => {
                setSelectedThird(item);
                if (event.detail === 0) focusNextMenuColumn(event.currentTarget);
              }}>{item.label}<span aria-hidden="true">›</span></button>
          ) : <a key={item.label} href={item.href} className={third === item ? "is-selected" : ""}
            onMouseEnter={() => setSelectedThird(item)} onFocus={() => setSelectedThird(item)}>{item.label}</a>)}
        </div>
        {third?.children?.length ? <div className="v2-menu-col" aria-label={`${third.label}四级导航`}>{third.children.map(item => <a key={item.label} href={item.href}>{item.label}</a>)}</div> : null}
      </div>}
      {active === "locations" && <LocationMegaMenu allStoresHref={sitePath("/#locations")} onNavigate={() => setActive(null)} />}
      {active === "news" && <div className="mega-inner v2-link-menu">{newsCategories.map(item => <a href={newsCategoryHref(item.key)} key={item.key}>{item.label}</a>)}</div>}
      {active === "join" && <div className="mega-inner v2-link-menu">{joinLinks.map(item => <a href={item.href} key={item.label}>{item.label}</a>)}</div>}
    </div>}
    <div className={`mobile-menu v2-mobile-menu ${mobileOpen ? "is-open" : ""}`} inert={!mobileOpen}>
      <div className="mobile-menu-scroll">
        {mobileRoot && <button className="v2-mobile-back" type="button" onClick={() => {
          if (mobileRoot === "locations" && mobileDistrict) setMobileDistrict(null);
          else if (mobileRoot === "locations" && mobileCity) setMobileCity(null);
          else if (mobileRoot === "locations" && mobileProvince) setMobileProvince(null);
          else if (mobileTrail.length) setMobileTrail(mobileTrail.slice(0, -1));
          else setMobileRoot(null);
        }}>‹ 返回</button>}
        {!mobileRoot && primaryNav.map(item => {
          if (item.key === "about") {
            return <a className="mobile-direct-link" href={item.href} key={item.key} onClick={closeMobile}
              aria-current={current === "about" ? "page" : undefined}>{item.label}</a>;
          }
          const { key, label } = item;
          return <button className="mobile-nav-trigger" type="button" key={key} onClick={() => setMobileRoot(key)}>{label}<b aria-hidden="true">›</b></button>;
        })}
        {mobileRoot === "products" && currentMobileItems.map(item => item.children ? <button className="mobile-nav-trigger" type="button" key={item.label} onClick={() => setMobileTrail([...mobileTrail, item])}>{item.label}<b>›</b></button> : <a className="v2-mobile-link" href={item.href} key={item.label} onClick={closeMobile}>{item.label}</a>)}
        {mobileRoot === "locations" && !mobileProvince && Object.keys(locationData).map(province => <button className="mobile-nav-trigger" type="button" key={province} onClick={() => setMobileProvince(province)}>{province}<b>›</b></button>)}
        {mobileRoot === "locations" && mobileProvince && !mobileCity && Object.keys(locationData[mobileProvince].cities).map(city => <button className="mobile-nav-trigger" type="button" key={city} onClick={() => setMobileCity(city)}>{city}<b>›</b></button>)}
        {mobileRoot === "locations" && mobileProvince && mobileCity && !mobileDistrict && locationData[mobileProvince].cities[mobileCity].districts.map(district => <button className="mobile-nav-trigger" type="button" key={district.name} onClick={() => setMobileDistrict(district.name)}>{district.name}<b>›</b></button>)}
        {mobileRoot === "locations" && mobileProvince && mobileCity && mobileDistrict && locationData[mobileProvince].cities[mobileCity].districts.find(district => district.name === mobileDistrict)?.stores.map(store => <a className="v2-mobile-link" href={sitePath(`/stores/${store.slug}`)} onClick={closeMobile} key={store.slug}>{store.name}</a>)}
        {mobileRoot === "news" && newsCategories.map(item => <a className="v2-mobile-link" href={newsCategoryHref(item.key)} key={item.key} onClick={closeMobile}>{item.label}</a>)}
        {mobileRoot === "join" && joinLinks.map(item => <a className="v2-mobile-link" href={item.href} key={item.label} onClick={closeMobile}>{item.label}</a>)}
      </div>
    </div>
  </header>;
}
