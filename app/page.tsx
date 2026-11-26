"use client";

import { useEffect, useRef, useState } from "react";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import NationalPresence from "./components/NationalPresence";
import HomeNewsSection from "./components/HomeNewsSection";
import HomeProductsSection from "./components/HomeProductsSection";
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

export default function Home() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % slides.length), 6200);
    return () => window.clearInterval(timer);
  }, [paused]);
  const goTo = (index: number) => setActive((index + slides.length) % slides.length);
  return <main>
    <SiteHeader />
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
    <section className="v2-brand-intro" aria-label="GetX 品牌介绍"><p><strong>GetX</strong> 怀揣着对于极致空间体验与设计美学的梦想，打造城市中的第三空间。愿每位用户在 GetX 有所得、有所获，最终成长为理想中的自己。</p></section>
    <NationalPresence />
    <HomeProductsSection />
    <HomeNewsSection />
    <SiteFooter />
  </main>;
}
