import { sitePath } from "../site-path";
import GetXWordmark from "./GetXWordmark";

const socialPlatforms = [
  { name: "Twitter", mark: "X" },
  { name: "LinkedIn", mark: "in" },
  { name: "YouTube", mark: "▶" },
  { name: "Instagram", mark: "◎" },
  { name: "TikTok", mark: "♪" },
] as const;

const footerGroups = [
  {
    title: "门店与空间",
    links: [
      { label: "空间位置", href: sitePath("/#locations") },
      { label: "空间系列", href: sitePath("/products/spaces") },
      { label: "空间设备", href: sitePath("/products/equipment") },
      { label: "资讯中心", href: sitePath("/news") },
    ],
  },
  {
    title: "会员与服务",
    links: [
      { label: "GetX 会员", href: sitePath("/explore/membership") },
      { label: "会员制度", href: sitePath("/explore/membership-system") },
      { label: "会员权益", href: sitePath("/explore/membership-benefits") },
      { label: "会员商城", href: sitePath("/explore/membership-store") },
    ],
  },
  {
    title: "产品",
    links: [
      { label: "产品说明", href: sitePath("/explore/product-overview") },
      { label: "空间系列", href: sitePath("/products/spaces") },
      { label: "GetX AI", href: sitePath("/explore/getx-ai") },
      { label: "GetX 活动", href: sitePath("/explore/getx-events") },
    ],
  },
  {
    title: "品牌与合作",
    links: [
      { label: "关于 GetX", href: sitePath("/about") },
      { label: "加入团队", href: sitePath("/join/team") },
      { label: "开一家 GetX", href: sitePath("/join/open-a-getx") },
      { label: "GetX 资讯", href: sitePath("/news") },
    ],
  },
] as const;

export default function SiteFooter() {
  return (
    <footer id="site-footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <a className="footer-logo" href={sitePath("/")} aria-label="返回 GetX 首页">
            <GetXWordmark />
          </a>

          <button className="language-pill" type="button" aria-label="当前语言：简体中文（中国大陆）">
            <span aria-hidden="true">◎</span>
            简体中文（中国大陆）
          </button>

          <nav className="footer-social" aria-label="社交媒体（占位链接）">
            {socialPlatforms.map((platform) => (
              <a
                href="#site-footer"
                aria-label={`${platform.name}（占位链接）`}
                title={`${platform.name}（占位）`}
                key={platform.name}
              >{platform.mark}</a>
            ))}
          </nav>

          <div className="footer-legal">
            <span>© 2026 GetX</span>
            <a href="#site-footer">服务条款</a>
            <a href="#site-footer">隐私政策</a>
          </div>
        </div>

        <nav className="footer-links" aria-label="页脚导航">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <p>{group.title}</p>
              {group.links.map((link) => <a href={link.href} key={link.label}>{link.label}</a>)}
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
