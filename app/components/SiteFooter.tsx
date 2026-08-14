import { sitePath } from "../site-path";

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
      { label: "查找附近门店", href: sitePath("/#reservation") },
      { label: "空间环境", href: sitePath("/#spaces") },
      { label: "座位类型", href: sitePath("/#spaces") },
      { label: "到店指引", href: sitePath("/#reservation") },
    ],
  },
  {
    title: "会员与服务",
    links: [
      { label: "会员方案", href: sitePath("/#reservation") },
      { label: "座位预约", href: sitePath("/#reservation") },
      { label: "团购验券", href: sitePath("/#reservation") },
      { label: "常见问题", href: sitePath("/#reservation") },
    ],
  },
  {
    title: "产品",
    links: [
      { label: "空间产品", href: sitePath("/products/spaces") },
      { label: "设备产品", href: sitePath("/products/equipment") },
      { label: "AI规划 KonwX", href: sitePath("/#spaces") },
      { label: "增值服务", href: sitePath("/#spaces") },
    ],
  },
  {
    title: "品牌与合作",
    links: [
      { label: "关于 GetX", href: sitePath("/about") },
      { label: "GetX 合伙人", href: sitePath("/#about") },
      { label: "加入 GetX", href: sitePath("/#about") },
      { label: "联系我们", href: sitePath("/about#contact") },
    ],
  },
] as const;

export default function SiteFooter() {
  return (
    <footer id="site-footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <a className="footer-logo" href={sitePath("/")} aria-label="返回得到 GetX 首页">
            <img src={sitePath("/getx-logo.png")} alt="得到 GetX" />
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
            <span>© 2026 得到 GetX</span>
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
