"use client";

import { useState } from "react";
import { locationData } from "../site-data";
import { sitePath } from "../site-path";

const cities = Object.entries(locationData).flatMap(([province, value]) =>
  Object.entries(value.cities).map(([city, data]) => ({ province, city, stores: data.districts.flatMap(district => district.stores) })),
);

const formatStat = new Intl.NumberFormat("zh-CN");
const storeCount = cities.reduce((total, city) => total + city.stores.length, 0);
const seatsPerStore = 60;
const scaleStats = [
  { label: "全国连锁门店（家）", value: formatStat.format(storeCount) },
  { label: "覆盖城市（座）", value: formatStat.format(cities.length) },
  { label: "累计服务用户（位）", value: "约 1 万" },
  { label: "全国学习席位（个）", value: `约 ${formatStat.format(storeCount * seatsPerStore)}` },
];

// Approximate positions on the illustrative map; these are not geocoded store coordinates.
const markers: Record<string, { x: number; y: number }> = {
  北京市: { x: 67, y: 39 }, 济南市: { x: 68, y: 51 }, 淄博市: { x: 71, y: 49 },
  威海市: { x: 78, y: 49 }, 武汉市: { x: 62, y: 66 }, 吉林市: { x: 82, y: 30 },
};

export default function NationalPresence() {
  const [selected, setSelected] = useState(cities[0]?.city ?? "");
  const current = cities.find(item => item.city === selected) ?? cities[0];
  return <section className="v2-presence" id="locations" aria-labelledby="presence-heading">
    <header className="v2-centered-section-heading">
      <h2 id="presence-heading">空间位置</h2>
      <p className="v2-section-heading-en" lang="en">SPACE LOCATIONS</p>
    </header>
    <div className="v2-presence-main">
      <div className="v2-presence-copy">
        <h3>让更好的专注空间，抵达更多城市。</h3>
        <p>从一方理想座席，到逐渐延伸的城市网络。</p>
        <div className="v2-city-list" aria-label="选择城市">{cities.map(item => <button type="button" key={item.city} className={selected === item.city ? "is-active" : ""} aria-pressed={selected === item.city} onClick={() => setSelected(item.city)}>{item.city.replace(/市$/, "")}</button>)}</div>
      </div>
      <div className="v2-national-map" aria-label="GetX 已展示门店的城市分布示意图">
        <svg className="v2-map-outline" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="M93 258 158 216 213 236 254 172 322 177 364 135 444 152 494 96 573 112 618 153 687 123 728 163 825 161 903 203 873 255 809 269 795 334 748 355 782 400 741 441 690 444 675 503 629 516 609 553 548 529 513 552 466 516 421 514 378 471 333 488 298 446 232 457 195 408 144 407 165 346 113 321Z" fill="#f0f0ef" stroke="#d9d9d7" strokeWidth="3" /></svg>
        {cities.map(item => <button type="button" key={item.city} className={`v2-map-marker ${selected === item.city ? "is-active" : ""}`} style={{ left: `${markers[item.city]?.x ?? 50}%`, top: `${markers[item.city]?.y ?? 50}%` }} onClick={() => setSelected(item.city)} aria-label={`查看${item.city}门店`} title={item.city} />)}
        <div className="v2-map-detail"><span>{current.province}</span><h3>{current.city}</h3><p>{current.stores.map(store => store.name).join(" · ")}</p><div>{current.stores.map(store => <a href={sitePath(`/stores/${store.slug}`)} key={store.slug}>查看{store.name}</a>)}</div></div>
        <small>城市位置示意；门店地址以详情页为准</small>
      </div>
    </div>
    <div className="v2-stat-row" aria-label="品牌规模数据">
      {scaleStats.map(({ label, value }) => (
        <div key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
    <p className="v2-stats-note">门店与城市数按当前官网门店清单统计。服务用户数为预览估算，学习席位按每家门店约 {seatsPerStore} 个估算。</p>
  </section>;
}
