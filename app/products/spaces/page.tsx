import type { Metadata } from "next";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { sitePath } from "../../site-path";

export const metadata: Metadata = {
  title: "空间产品｜得到 GetX",
  description: "了解 GetX 标准店、GetX Super 店与 GetX Plus 店三种空间产品模型。",
};

const productLines = [
  {
    key: "standard",
    index: "01",
    name: "GetX 标准店",
    label: "STANDARD",
    positioning: "稳定、清晰、可复制的自习空间基础模型",
    description: "以高效座位规划为核心，覆盖日常学习、备考与深度工作的主要使用场景，作为 GetX 门店产品的标准基线。",
    image: sitePath("/getx-space-focus.jpg"),
    metrics: [
      { label: "座位规模", value: "XX–XX 座", note: "待最终确认" },
      { label: "座位体系", value: "3 类", note: "覆盖主要学习场景" },
      { label: "空间模型", value: "标准化", note: "便于不同场地落地" },
    ],
    seatTypes: ["沉浸自习区", "观景自习区", "私密自习区"],
    facilities: ["人体工学座椅", "独立桌面照明", "座位独立电源", "高速稳定网络", "智能门禁系统", "空间安静管理"],
  },
  {
    key: "super",
    index: "02",
    name: "GetX Super 店",
    label: "SUPER",
    positioning: "在标准店完整配置之上，增加独立单间场景",
    description: "保留标准店的全部座位体系与基础设施，并为需要长时间独立学习、线上沟通或更高私密度的用户增加单间产品。",
    image: sitePath("/getx-space-private.jpg"),
    metrics: [
      { label: "座位规模", value: "扩展模型", note: "容量待最终确认" },
      { label: "空间场景", value: "4 类", note: "标准座位 + 独立单间" },
      { label: "新增配置", value: "单间", note: "数量按场地规划" },
    ],
    seatTypes: ["沉浸自习区", "观景自习区", "私密自习区", "独立单间"],
    facilities: ["包含标准店全部设施", "独立单间模块", "单间独立照明", "单间独立电源", "更高私密度", "分区预约管理"],
  },
  {
    key: "plus",
    index: "03",
    name: "GetX Plus 店",
    label: "PLUS",
    positioning: "覆盖学习、独立使用与小型协作的综合旗舰模型",
    description: "在完整座位与单间体系之外增加会议室，为个人学习、小组讨论与轻量协作提供更全面的第三空间配置。",
    image: sitePath("/getx-space-window.jpg"),
    metrics: [
      { label: "座位规模", value: "旗舰模型", note: "容量待最终确认" },
      { label: "空间场景", value: "完整体系", note: "座位、单间与会议室" },
      { label: "新增配置", value: "会议室", note: "支持多人协作" },
    ],
    seatTypes: ["沉浸自习区", "观景自习区", "私密自习区", "独立单间", "会议室"],
    facilities: ["包含 Super 店全部设施", "会议室空间", "会议显示设备预留", "多人电源与网络", "会议预约管理", "完整基础设施体系"],
  },
] as const;

export default function SpaceProductsPage() {
  return (
    <main className="space-products-page">
      <SiteHeader current="products" />

      <section className="product-lines-hero">
        <p>GETX SPACE PRODUCTS</p>
        <h1>三种空间模型，<br />对应不同的<span>城市需求</span></h1>
        <div className="product-hero-note">
          <b>GetX 空间产品</b>
          <p>从高效标准模型，到带有独立单间与会议空间的综合门店，形成清晰、可扩展的产品线。</p>
        </div>
      </section>

      <section className="product-model-stack" aria-label="GetX 空间产品模型">
        {productLines.map((product) => (
          <article className={`product-model-card model-${product.key}`} key={product.key}>
            <header className="product-model-header">
              <div><span>{product.index}</span><i>{product.label}</i></div>
              <h2>{product.name}</h2>
              <p>{product.positioning}</p>
            </header>

            <div className="product-model-main">
              <div className="product-model-image">
                <img src={product.image} alt={`${product.name}空间示意`} />
                <span>{product.name} · 空间配置示意</span>
              </div>
              <div className="product-model-summary">
                <p>{product.description}</p>
                <div className="product-metrics">
                  {product.metrics.map((metric) => (
                    <div key={metric.label}><span>{metric.label}</span><b>{metric.value}</b><small>{metric.note}</small></div>
                  ))}
                </div>
              </div>
            </div>

            <div className="product-configuration">
              <section>
                <p>座位与空间类型</p>
                <div className="product-seat-tags">{product.seatTypes.map((seat) => <span key={seat}>{seat}</span>)}</div>
              </section>
              <section>
                <p>基础设施配置</p>
                <ul>{product.facilities.map((facility) => <li key={facility}><i>＋</i>{facility}</li>)}</ul>
              </section>
            </div>
          </article>
        ))}
      </section>

      <section className="product-planning-note">
        <p>PRODUCT PLANNING</p>
        <h2>先建立产品框架，<br />再让每一家店准确落地。</h2>
        <span>页面中的座位规模与部分设备数量目前为规划占位；后续确认正式产品手册后，可以直接替换为准确参数。</span>
        <a href={sitePath("/about#contact")}>联系 GetX <b>↗</b></a>
      </section>

      <SiteFooter />
    </main>
  );
}
