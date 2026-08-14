import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeatReservation from "../../components/SeatReservation";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import StoreGallery from "../../components/StoreGallery";
import { sitePath } from "../../site-path";

const storeProfiles = {
  "beijing-haidian": { name: "北京海淀店", city: "北京市", district: "海淀区", address: "详细地址待补充" },
  "zibo-1": { name: "淄博一店", city: "淄博市", district: "张店区", address: "中欧国际 A 座附近" },
  "zibo-2": { name: "淄博二店", city: "淄博市", district: "张店区", address: "详细地址待补充" },
  "weihai": { name: "威海店", city: "威海市", district: "环翠区", address: "高区 · 详细地址待复核" },
  "jinan-shanda": { name: "济南山大店", city: "济南市", district: "历城区", address: "洪家楼校区附近" },
  "jilin": { name: "吉林店", city: "吉林市", district: "船营区", address: "西典花园附近" },
  "wuhan-fuhua": { name: "武汉富华大厦店", city: "武汉市", district: "区域待确认", address: "富华大厦 · 详细地址待复核" },
} as const;

type StoreSlug = keyof typeof storeProfiles;
type StorePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(storeProfiles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: StorePageProps): Promise<Metadata> {
  const { slug } = await params;
  const store = storeProfiles[slug as StoreSlug];
  if (!store) return { title: "门店｜得到 GetX" };
  return {
    title: `${store.name}｜得到 GetX 自习室`,
    description: `了解${store.name}的自习座位、空间设备并体验座位预约原型。`,
  };
}

export default async function StorePage({ params }: StorePageProps) {
  const { slug } = await params;
  const store = storeProfiles[slug as StoreSlug];
  if (!store) notFound();

  return (
    <main className="store-page">
      <SiteHeader current="locations" />

      <section className="store-hero">
        <div className="store-breadcrumb"><a href={sitePath("/")}>首页</a><span>›</span><span>空间位置</span><span>›</span><b>{store.city} · {store.district}</b></div>
        <div className="store-hero-heading">
          <div>
            <p>GETX SPACE · {store.city.toUpperCase()}</p>
            <h1>{store.name}</h1>
          </div>
          <div className="store-hero-meta"><span>区域</span><b>{store.district}</b><small>{store.address}</small></div>
        </div>
        <nav className="store-quick-nav" aria-label="门店页面快捷导航">
          <a href="#gallery"><span>01</span><b>店铺图片介绍</b><i>↓</i></a>
          <a href="#booking"><span>02</span><b>预约功能</b><i>↓</i></a>
          <a href="#space-and-equipment"><span>03</span><b>区域及设备介绍</b><i>↓</i></a>
        </nav>
        <StoreGallery storeName={store.name} />
      </section>

      <section className="store-section reservation-section" id="booking">
        <div className="store-section-heading reservation-heading"><p>02 · 座位预约</p><h2>预约</h2><span><b>选择一个时间，预约你的座位。</b>参考空间列表与平面图完成的交互原型；后续可连接真实会员、门店库存与支付系统。</span></div>
        <SeatReservation />
      </section>

      <section className="store-section seat-introduction" id="space-and-equipment">
        <div className="store-section-heading"><p>03 · 店铺区域介绍</p><h2>找到适合你的<br />自习座位</h2><span>根据学习时长、自然采光与私密程度，选择更适合此刻状态的位置。</span></div>
        <div className="store-seat-grid">
          <article><img src={sitePath("/getx-space-focus.jpg")} alt="沉浸自习区" /><div><span>FOCUS</span><h3>沉浸自习区</h3><p>清晰的个人边界与稳定桌面，适合备考、刷题和长时间深度专注。</p></div></article>
          <article><img src={sitePath("/getx-space-window.jpg")} alt="观景自习区" /><div><span>WINDOW</span><h3>观景自习区</h3><p>靠近自然采光与开阔视野，适合阅读、轻办公和日常学习。</p></div></article>
          <article><img src={sitePath("/getx-space-private.jpg")} alt="私密自习区" /><div><span>PRIVATE</span><h3>私密自习区</h3><p>更具包裹感的分隔形式，为需要安静的人保留独立的专注空间。</p></div></article>
        </div>
      </section>

      <section className="store-section equipment-section" id="equipment">
        <div className="store-section-heading"><p>04 · 设备介绍</p><h2>把学习需要的<br />细节准备好</h2><span>以下为官网原型中的标准空间配置，后续可按不同门店补充具体设备品牌与数量。</span></div>
        <div className="equipment-grid">
          <article><i>01</i><h3>人体工学座椅</h3><p>为长时间学习提供稳定支撑，减少久坐带来的疲劳感。</p></article>
          <article><i>02</i><h3>独立照明与电源</h3><p>每个学习位置均规划桌面照明与便捷的设备供电空间。</p></article>
          <article><i>03</i><h3>高速稳定网络</h3><p>覆盖日常资料下载、在线课程与多设备连接等使用场景。</p></article>
          <article><i>04</i><h3>门禁与安静管理</h3><p>通过清晰的空间规则与出入管理，持续维护专注氛围。</p></article>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
