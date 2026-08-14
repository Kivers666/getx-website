"use client";

import { useRef } from "react";
import { sitePath } from "../site-path";

type ProductItem = {
  key: string;
  name: string;
  english: string;
  image?: string;
  crop?: string;
  visual?: "air" | "system";
};

const productItems: ProductItem[] = [
  { key: "lighting", name: "灯具", english: "Focus Light", image: sitePath("/getx-space-focus.jpg"), crop: "is-lighting" },
  { key: "desk", name: "桌子", english: "Study Desk", image: sitePath("/getx-space-window.jpg"), crop: "is-desk" },
  { key: "chair", name: "椅子", english: "Ergonomic Chair", image: sitePath("/getx-space-private.jpg"), crop: "is-chair" },
  { key: "air", name: "全屋空气净化器", english: "Air System", visual: "air" },
  { key: "infrastructure", name: "基础设施", english: "Infrastructure", visual: "system" },
];

export default function EquipmentCarousel() {
  const stripRef = useRef<HTMLDivElement>(null);
  const move = (direction: -1 | 1) => {
    stripRef.current?.scrollBy({ left: direction * Math.max(280, stripRef.current.clientWidth * 0.72), behavior: "smooth" });
  };

  return (
    <nav className="equipment-carousel" aria-roledescription="产品轮播图" aria-label="GetX 设备产品快捷目录">
      <button className="equipment-strip-arrow is-previous" type="button" onClick={() => move(-1)} aria-label="向左浏览设备产品">←</button>
      <div className="equipment-product-strip" ref={stripRef}>
        {productItems.map((product) => (
          <a className="equipment-catalog-item" href={`#equipment-${product.key}`} key={product.key}>
            <span className={`equipment-catalog-visual ${product.crop ?? ""} ${product.visual ? `is-${product.visual}` : ""}`}>
              {product.image && <img src={product.image} alt="" />}
              {product.visual === "air" && <i className="equipment-catalog-air"><b /><span /></i>}
              {product.visual === "system" && <i className="equipment-catalog-system"><b /><b /><b /><span /></i>}
            </span>
            <strong>{product.name}</strong>
            <small>{product.english}</small>
          </a>
        ))}
      </div>
      <button className="equipment-strip-arrow is-next" type="button" onClick={() => move(1)} aria-label="向右浏览设备产品">→</button>
    </nav>
  );
}
