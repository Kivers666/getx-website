import type { Metadata } from "next";
import EquipmentCarousel from "../../components/EquipmentCarousel";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { sitePath } from "../../site-path";

export const metadata: Metadata = {
  title: "设备产品｜得到 GetX",
  description: "了解得到 GetX 的灯具、桌子、椅子、全屋空气净化器与基础设施产品规划。",
};

const equipmentProducts = [
  {
    key: "lighting",
    index: "01",
    name: "灯具",
    english: "GETX FOCUS LIGHT",
    title: "把光留在桌面，\n把干扰留在外面。",
    description: "围绕长时间阅读与书写场景规划的座位灯具，重点关注桌面照明、眩光控制与用户独立操作。",
    image: sitePath("/getx-space-focus.jpg"),
    highlights: ["桌面定向照明", "单座独立控制", "亮度方案待确认"],
    features: ["防眩光设计方向", "适配不同桌面布局", "便于门店统一维护", "正式光学参数待测试"],
  },
  {
    key: "desk",
    index: "02",
    name: "桌子",
    english: "GETX STUDY DESK",
    title: "一张桌子，\n容纳持续专注。",
    description: "根据资料、电脑与随身设备同时使用的场景规划桌面尺度，并把走线、供电与个人边界整合进座位结构。",
    image: sitePath("/getx-space-window.jpg"),
    highlights: ["宽幅学习桌面", "隐藏式走线规划", "多种座位结构"],
    features: ["适配沉浸与临窗座位", "独立电源位置预留", "耐用易维护材质方向", "正式尺寸待产品手册确认"],
  },
  {
    key: "chair",
    index: "03",
    name: "椅子",
    english: "GETX ERGONOMIC CHAIR",
    title: "坐得更稳定，\n才能学得更久。",
    description: "以人体工学支撑与长时间坐姿为出发点，为不同身高与使用习惯保留基础调节能力。",
    image: sitePath("/getx-space-private.jpg"),
    highlights: ["人体工学支撑", "基础高度调节", "透气接触面方向"],
    features: ["适配长时间学习", "座椅调节结构规划", "门店耐用性考虑", "正式材料与参数待确认"],
  },
  {
    key: "air",
    index: "04",
    name: "全屋空气净化器",
    english: "GETX WHOLE-SPACE AIR SYSTEM",
    title: "看不见的空气，\n也是空间体验。",
    description: "面向长时间、多用户共处的门店环境，规划整店空气循环、过滤与日常维护提示能力。",
    visual: "air",
    highlights: ["全屋空气循环", "空气状态监测方向", "滤芯维护提醒方向"],
    features: ["适配不同门店面积", "设备运行状态可视化方向", "便于日常维护管理", "净化指标待设备选型后确认"],
  },
  {
    key: "infrastructure",
    index: "05",
    name: "基础设施",
    english: "GETX SPACE INFRASTRUCTURE",
    title: "稳定运行，\n来自看不见的底座。",
    description: "将网络、电力、照明、门禁与安全管理作为统一系统规划，为不同 GetX 门店模型提供一致的空间基础。",
    visual: "system",
    highlights: ["高速网络覆盖", "座位电力系统", "门禁与安全管理"],
    features: ["基础照明系统", "分区网络与供电规划", "门店设备维护逻辑", "后续接入真实管理平台"],
  },
] as const;

export default function EquipmentProductsPage() {
  return (
    <main className="equipment-products-page">
      <SiteHeader current="products" />

      <section className="equipment-products-hero">
        <div className="equipment-products-title">
          <p>GETX EQUIPMENT PRODUCTS</p>
          <h1>设备产品</h1>
          <span>从每一束光、每一张桌椅，到整店空气与基础系统，共同组成 GetX 的专注空间。</span>
        </div>
        <EquipmentCarousel />
      </section>

      <section className="equipment-modules" aria-label="GetX 设备产品介绍">
        {equipmentProducts.map((product) => (
          <article className={`equipment-product-module module-${product.key}`} id={`equipment-${product.key}`} key={product.key}>
            <header>
              <div><span>{product.index}</span><p>{product.english}</p></div>
              <h2>{product.name}</h2>
              <i>产品规划中</i>
            </header>

            <div className="equipment-module-main">
              <div className={`equipment-module-visual ${product.visual ? `is-${product.visual}` : "has-image"}`}>
                {product.image && <img src={product.image} alt={`${product.name}使用场景示意`} />}
                {product.visual === "air" && <div className="air-device module-air-device"><i /><span /><b /></div>}
                {product.visual === "system" && <div className="system-device module-system-device"><i /><i /><i /><i /><span /></div>}
              </div>
              <div className="equipment-module-copy">
                <h3>{product.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
                <p>{product.description}</p>
                <div className="equipment-highlights">
                  {product.highlights.map((highlight, index) => <div key={highlight}><span>0{index + 1}</span><b>{highlight}</b></div>)}
                </div>
              </div>
            </div>

            <div className="equipment-feature-list">
              <p>规划配置</p>
              <ul>{product.features.map((feature) => <li key={feature}><i>＋</i>{feature}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>

      <section className="equipment-page-note">
        <p>PRODUCT SPECIFICATION</p>
        <h2>设备方向已经清晰，<br />正式参数仍需逐项验证。</h2>
        <span>当前页面用于搭建设备产品线结构。品牌、型号、尺寸、功率及性能指标将在产品选型完成后统一补充。</span>
      </section>

      <SiteFooter />
    </main>
  );
}
