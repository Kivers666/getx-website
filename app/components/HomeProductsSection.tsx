"use client";

import { useId, useRef, useState } from "react";
import { productSections, type ProductSection } from "../site-data";

function ProductCarousel({ section }: { section: ProductSection }) {
  const railRef = useRef<HTMLDivElement>(null);
  const railId = useId();
  const [active, setActive] = useState(0);
  const slides = section.children;

  function move(direction: -1 | 1) {
    const rail = railRef.current;
    const next = active + direction;
    if (!rail || next < 0 || next >= slides.length) return;
    rail.scrollTo({ left: next * rail.clientWidth });
  }

  return (
    <article className="v2-product-card" aria-label={section.label} aria-roledescription="轮播图">
      <header className="v2-product-card-heading">
        <h3><a href={section.href}>{section.label}</a></h3>
        <span aria-hidden="true">{active + 1} / {slides.length}</span>
      </header>
      <div
        className="v2-product-rail"
        id={railId}
        ref={railRef}
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          if (clientWidth > 0) {
            setActive(Math.min(slides.length - 1, Math.max(0, Math.round(scrollLeft / clientWidth))));
          }
        }}
      >
        {slides.map((slide, index) => (
          <a className="v2-product-slide" href={slide.href} key={slide.label}
            aria-hidden={index !== active} tabIndex={index === active ? 0 : -1}>
            <img src={slide.preview.image} alt="" loading="lazy" decoding="async" draggable={false} />
            <div className="v2-product-slide-copy">
              <h4>{slide.label}</h4>
              <p>{slide.preview.description}</p>
            </div>
          </a>
        ))}
      </div>
      <div className="v2-product-card-controls">
        <a href={slides[active].href}>了解更多<span className="sr-only">：{slides[active].label}</span></a>
        <span className="sr-only" role="status">{slides[active].label}，第 {active + 1} 项，共 {slides.length} 项</span>
        <div role="group" aria-label={`${section.label}切换`}>
          <button type="button" aria-label={`${section.label}上一项`} aria-controls={railId} disabled={active === 0} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label={`${section.label}下一项`} aria-controls={railId} disabled={active === slides.length - 1} onClick={() => move(1)}>→</button>
        </div>
      </div>
    </article>
  );
}

export default function HomeProductsSection() {
  return (
    <section className="v2-products" id="products" aria-labelledby="products-heading">
      <header className="v2-centered-section-heading">
        <h2 id="products-heading">产品与服务</h2>
        <p className="v2-section-heading-en" lang="en">PRODUCTS &amp; SERVICES</p>
      </header>
      <div className="v2-product-grid">
        {productSections.map(section => <ProductCarousel key={section.label} section={section} />)}
      </div>
    </section>
  );
}
