"use client";

import { useRef, useState } from "react";
import { sitePath } from "../site-path";

const gallerySlides = [
  { image: sitePath("/getx-space-focus.jpg"), label: "沉浸自习区", note: "清晰边界 · 适合长时间专注" },
  { image: sitePath("/getx-space-window.jpg"), label: "观景自习区", note: "自然采光 · 视野更加舒展" },
  { image: sitePath("/getx-space-private.jpg"), label: "私密自习区", note: "安静包裹 · 保留个人空间" },
] as const;

export default function StoreGallery({ storeName }: { storeName: string }) {
  const [active, setActive] = useState(0);
  const touchStart = useRef<number | null>(null);
  const goTo = (index: number) => setActive((index + gallerySlides.length) % gallerySlides.length);

  return (
    <div
      className="store-gallery"
      id="gallery"
      aria-roledescription="店铺图片轮播图"
      aria-label={`${storeName}图片介绍`}
      onTouchStart={(event) => { touchStart.current = event.changedTouches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        const end = event.changedTouches[0]?.clientX;
        if (start !== null && end !== undefined && Math.abs(start - end) > 44) goTo(active + (start > end ? 1 : -1));
        touchStart.current = null;
      }}
    >
      <div className="store-gallery-track" style={{ transform: `translateX(-${active * 100}%)` }}>
        {gallerySlides.map((slide, index) => (
          <figure aria-hidden={active !== index} key={slide.label}>
            <img src={slide.image} alt={`${storeName}${slide.label}实景`} />
            <figcaption><span>{String(index + 1).padStart(2, "0")} / 03 · {slide.label}</span><b>{slide.note}</b></figcaption>
          </figure>
        ))}
      </div>
      <div className="store-gallery-controls">
        <button type="button" onClick={() => goTo(active - 1)} aria-label="上一张店铺图片">←</button>
        <div role="tablist" aria-label="选择店铺图片">
          {gallerySlides.map((slide, index) => (
            <button className={active === index ? "is-active" : ""} type="button" role="tab" aria-label={slide.label} aria-selected={active === index} onClick={() => setActive(index)} key={slide.label}><span /></button>
          ))}
        </div>
        <button type="button" onClick={() => goTo(active + 1)} aria-label="下一张店铺图片">→</button>
      </div>
    </div>
  );
}
