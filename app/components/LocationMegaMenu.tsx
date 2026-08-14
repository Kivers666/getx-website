"use client";

import { useState } from "react";
import { sitePath } from "../site-path";

type StoreLocation = {
  name: string;
  detail: string;
  slug: string;
  pending?: boolean;
};

type DistrictLocation = {
  name: string;
  stores: StoreLocation[];
};

type CityLocation = {
  districts: DistrictLocation[];
  marker: { left: string; top: string };
};

type ProvinceLocation = {
  cities: Record<string, CityLocation>;
};

const locationData: Record<string, ProvinceLocation> = {
  北京市: {
    cities: {
      北京市: {
        districts: [{ name: "海淀区", stores: [{ name: "北京海淀店", detail: "海淀区 · 地址待补充", slug: "beijing-haidian", pending: true }] }],
        marker: { left: "59%", top: "42%" },
      },
    },
  },
  山东省: {
    cities: {
      淄博市: {
        districts: [{ name: "张店区", stores: [{ name: "一店", detail: "张店区", slug: "zibo-1" }, { name: "二店", detail: "张店区", slug: "zibo-2" }] }],
        marker: { left: "48%", top: "48%" },
      },
      威海市: {
        districts: [{ name: "环翠区", stores: [{ name: "威海店", detail: "高区 · 待最终地址复核", slug: "weihai", pending: true }] }],
        marker: { left: "75%", top: "34%" },
      },
      济南市: {
        districts: [{ name: "历城区", stores: [{ name: "山大店", detail: "洪家楼校区附近", slug: "jinan-shanda" }] }],
        marker: { left: "43%", top: "45%" },
      },
    },
  },
  吉林省: {
    cities: {
      吉林市: {
        districts: [{ name: "船营区", stores: [{ name: "吉林店", detail: "船营区", slug: "jilin" }] }],
        marker: { left: "67%", top: "38%" },
      },
    },
  },
  湖北省: {
    cities: {
      武汉市: {
        districts: [{ name: "区域待确认", stores: [{ name: "富华大厦店", detail: "所在行政区待复核", slug: "wuhan-fuhua", pending: true }] }],
        marker: { left: "52%", top: "52%" },
      },
    },
  },
};

export const mobileLocationGroups = Object.entries(locationData).map(([province, value]) => ({
  region: province.replace(/[省市]$/, ""),
  stores: Object.entries(value.cities).flatMap(([city, location]) =>
    location.districts.flatMap((district) =>
      district.stores.map((store) => ({
        name: store.name,
        meta: `${city} · ${district.name}`,
        href: sitePath(`/stores/${store.slug}`),
      })),
    ),
  ),
}));

type LocationMegaMenuProps = {
  allStoresHref: string;
  onNavigate?: () => void;
};

export default function LocationMegaMenu({ allStoresHref, onNavigate }: LocationMegaMenuProps) {
  const [selectedProvince, setSelectedProvince] = useState("北京市");
  const [selectedCity, setSelectedCity] = useState("北京市");
  const [selectedDistrict, setSelectedDistrict] = useState("海淀区");

  const chooseProvince = (province: string) => {
    const firstCity = Object.keys(locationData[province].cities)[0];
    setSelectedProvince(province);
    setSelectedCity(firstCity);
    setSelectedDistrict(locationData[province].cities[firstCity].districts[0].name);
  };

  const chooseCity = (city: string) => {
    setSelectedCity(city);
    setSelectedDistrict(locationData[selectedProvince].cities[city].districts[0].name);
  };

  const selectedLocation = locationData[selectedProvince].cities[selectedCity] ?? Object.values(locationData[selectedProvince].cities)[0];
  const selectedDistrictLocation = selectedLocation.districts.find((district) => district.name === selectedDistrict) ?? selectedLocation.districts[0];

  return (
    <div className="mega-inner location-menu">
      <section className="location-column">
        <p className="mega-label">省 / 直辖市</p>
        <div className="mega-options mega-options-primary">
          {Object.keys(locationData).map((province) => (
            <button type="button" className={selectedProvince === province ? "is-selected" : ""} onMouseEnter={() => chooseProvince(province)} onFocus={() => chooseProvince(province)} onClick={() => chooseProvince(province)} key={province}>{province}<span aria-hidden="true">›</span></button>
          ))}
        </div>
      </section>

      <section className="location-column">
        <p className="mega-label">城市</p>
        <div className="mega-options mega-options-secondary">
          {Object.keys(locationData[selectedProvince].cities).map((city) => (
            <button type="button" className={selectedCity === city ? "is-selected" : ""} onMouseEnter={() => chooseCity(city)} onFocus={() => chooseCity(city)} onClick={() => chooseCity(city)} key={city}>{city}<span aria-hidden="true">›</span></button>
          ))}
        </div>
      </section>

      <section className="region-column">
        <div className="region-heading">
          <div>
            <p className="mega-label">区域</p>
            <div className="region-list">
              {selectedLocation.districts.map((district) => (
                <button type="button" className={selectedDistrictLocation.name === district.name ? "is-selected" : ""} onMouseEnter={() => setSelectedDistrict(district.name)} onFocus={() => setSelectedDistrict(district.name)} onClick={() => setSelectedDistrict(district.name)} key={district.name}>{district.name}</button>
              ))}
            </div>
          </div>
          <a href={allStoresHref} onClick={onNavigate}>查看全部门店 <span>↗</span></a>
        </div>

        <div className="store-panel">
          <div className="store-panel-heading"><p className="mega-label">门店</p><span>{selectedDistrictLocation.stores.length} 家</span></div>
          <div className="store-list">
            {selectedDistrictLocation.stores.map((store) => (
              <a className={`store-item ${store.pending ? "is-pending" : ""}`} href={sitePath(`/stores/${store.slug}`)} onClick={onNavigate} key={store.slug}>
                <b>{store.name}</b><span>{store.detail}</span>{store.pending && <i>待复核</i>}<strong aria-hidden="true">↗</strong>
              </a>
            ))}
          </div>
        </div>

        <div className="map-card" aria-label={`${selectedCity}门店地图示意`}>
          <div className="map-grid" /><div className="map-water" /><div className="map-pin" style={selectedLocation.marker}><i /></div>
          <div className="map-caption"><b>{selectedCity} · {selectedDistrictLocation.name}</b><span>GetX 门店地图示意</span></div>
        </div>
      </section>
    </div>
  );
}
