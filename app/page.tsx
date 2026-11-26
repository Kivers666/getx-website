"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import NationalPresence from "./components/NationalPresence";
import HomeNewsSection from "./components/HomeNewsSection";
import HomeProductsSection from "./components/HomeProductsSection";
import { sitePath } from "./site-path";

const slides = [
  {
    image: sitePath("/home-immersive-1.jpg"),
    label: "学习与工作，本可以更舒适。",
    description: "在 GetX SPACE，舒适的环境让你放松身心，自在投入。",
  },
  {
    image: sitePath("/home-immersive-2.jpg"),
    label: "极佳的环境，让专注自然发生。",
    description: "GetX 舒适的环境，让你更专注，效率自然提升。",
  },
  {
    image: sitePath("/home-immersive-3.jpg"),
    label: "关于体验，我们从不妥协。",
    description: "从选址、设计到服务，每一个细节都反复打磨，只为给你最好的体验。",
  },
] as const;

export default function Home() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % slides.length), 6200);
    return () => window.clearInterval(timer);
  }, [paused]);
  const goTo = (index: number) => setActive((index + slides.length) % slides.length);
  return <main className="home-page">
    <SiteHeader immersive />
      <section
        className="hero"
        id="top"
        aria-roledescription="轮播图"
        aria-label="得到 GetX 重点内容"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
        }}
        onTouchStart={(event) => {
          const touch = event.changedTouches[0];
          touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
          setPaused(true);
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const end = event.changedTouches[0];
          if (start && end) {
            const x = start.x - end.clientX;
            const y = start.y - end.clientY;
            if (Math.abs(x) > 44 && Math.abs(x) > Math.abs(y)) goTo(active + (x > 0 ? 1 : -1));
          }
          touchStart.current = null;
          setPaused(false);
        }}
        onTouchCancel={() => {
          touchStart.current = null;
          setPaused(false);
        }}
      >
        <div className="slides-track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {slides.map((slide, index) => (
            <article
              className="hero-slide immersive-hero-slide"
              key={slide.image}
              aria-hidden={active !== index}
            >
              <img className="immersive-hero-image" src={slide.image} alt=""
                fetchPriority={index === 0 ? "high" : "auto"} />
              <div className="immersive-hero-copy">
                <h1>{slide.label.replace("，", "，\n")}</h1>
                <p>{slide.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="carousel-controls">
          <button className="hero-arrow-previous" type="button" onClick={() => goTo(active - 1)} aria-label="上一张">←</button>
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
          <button className="hero-arrow-next" type="button" onClick={() => goTo(active + 1)} aria-label="下一张">→</button>
        </div>
        <a className="immersive-hero-scroll" href="#brand-intro" aria-label="向下浏览品牌介绍">
          <ChevronDown size={22} aria-hidden="true" />
        </a>
      </section>
    <section className="v2-brand-intro" id="brand-intro" aria-label="GetX 品牌介绍"><p><strong>GetX</strong> 怀揣着对于极致空间体验与设计美学的梦想，打造城市中的第三空间。愿每位用户在 GetX 有所得、有所获，最终成长为理想中的自己。</p></section>
    <NationalPresence />
    <HomeProductsSection />
    <HomeNewsSection />
    <SiteFooter />
  </main>;
}
