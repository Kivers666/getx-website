import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the GetX homepage model", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>得到 GetX 自习室｜此刻开始<\/title>/i);
  assert.match(html, /学习与工作，本可以更舒适/);
  assert.match(html, /极佳的环境，让专注自然发生/);
  assert.match(html, /关于体验，我们从不妥协/);
  assert.match(html, /home-hero-1\.jpg/);
  assert.match(html, /home-hero-2\.jpg/);
  assert.match(html, /home-hero-3\.jpg/);
  assert.match(html, /home-brand-story-v2\.png/);
  assert.match(html, /GetX 品牌故事/);
  assert.match(html, /About GetX/);
  assert.doesNotMatch(html, /hero-primary-action/);
  assert.doesNotMatch(html, /mobile-hero-action/);
  assert.match(html, /GetX 产品介绍/);
  assert.match(html, /GetX 最新资讯/);
  assert.match(html, /product-module-grid/);
  assert.match(html, /news-carousel/);
  assert.match(html, /专注空间/);
  assert.match(html, /独立空间/);
  assert.match(html, /公共空间/);
  assert.match(html, /空间设施/);
  assert.match(html, /GetX 一周年庆典圆满落幕/);
  assert.equal((html.match(/class="module-view-all/g) ?? []).length, 3);
  assert.match(html, /href="\/about"[^>]*>查看全部/);
  assert.match(html, /href="\/products\/spaces"[^>]*>查看全部/);
  assert.match(html, /href="\/news"[^>]*>查看全部/);
  assert.match(html, /空间位置/);
  assert.match(html, /AI规划KonwX/);
  assert.match(html, /GetX合伙人/);
  assert.match(html, /门店与空间/);
  assert.match(html, /会员与服务/);
  assert.match(html, /品牌与合作/);
  assert.match(html, /Twitter（占位链接）/);
  assert.match(html, /简体中文（中国大陆）/);
  assert.match(html, /服务条款/);
  assert.match(html, /隐私政策/);
  assert.match(html, /aria-roledescription="轮播图"/);
  assert.doesNotMatch(html, /听书|课程|电子书/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("server-renders the GetX latest news page", async () => {
  const response = await render("/news");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>最新资讯｜得到 GetX<\/title>/i);
  assert.match(html, /GetX 一周年庆典圆满落幕/);
  assert.match(html, /GetX 会员体系全新升级上线/);
  assert.match(html, /GetX 济南印象城店盛大开业/);
  assert.match(html, /GetX 全国 9 城 25\+ 门店稳步发展中/);
  assert.match(html, /GetX 小程序正式上线/);
  assert.match(html, /href="\/news\/getx-first-anniversary"/);
});

test("server-renders an individual GetX news article", async () => {
  const response = await render("/news/getx-first-anniversary");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>GetX 一周年庆典圆满落幕｜得到 GetX<\/title>/i);
  assert.match(html, /从第一家空间投入使用/);
  assert.match(html, /返回资讯列表/);
});

test("server-renders the About GetX secondary page", async () => {
  const response = await render("/about");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>关于 GetX｜得到 GetX 自习室<\/title>/i);
  assert.match(html, /2025 年，我们创立了/);
  assert.match(html, /GetX 共享空间/);
  assert.match(html, /about-shared-space-v2\.png/);
  assert.match(html, /城市中的共享制第三空间/);
  assert.match(html, /品牌信息/);
  assert.match(html, /核心产品/);
  assert.match(html, /共享空间/);
  assert.doesNotMatch(html, /品牌定位|业务起点/);
  assert.match(html, /联系 GetX/);
  assert.match(html, /hello@getx\.example/);
});

test("server-renders the GetX store and reservation page", async () => {
  const response = await render("/stores/beijing-haidian");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>北京海淀店｜得到 GetX 自习室<\/title>/i);
  assert.match(html, /座位预约/);
  assert.match(html, /人体工学座椅/);
  assert.match(html, /可预约座位/);
  assert.match(html, /确认预约（原型）/);
  assert.match(html, /店铺图片介绍/);
  assert.match(html, /区域及设备介绍/);
  assert.match(html, /aria-expanded="false">空间位置<\/button>/);
  assert.match(html, /aria-expanded="false">产品<\/button>/);
  assert.match(html, /aria-expanded="false">关于 GetX<\/button>/);
  assert.match(html, /aria-expanded="false">合作加入<\/button>/);
  assert.doesNotMatch(html, /href="\/#reservation">空间位置<\/a>/);
  assert.ok(html.indexOf("store-gallery") < html.indexOf("reservation-section"));
  assert.ok(html.indexOf("reservation-section") < html.indexOf("seat-introduction"));
});

test("server-renders the GetX space product lines page", async () => {
  const response = await render("/products/spaces");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>空间产品｜得到 GetX<\/title>/i);
  assert.match(html, /GetX 标准店/);
  assert.match(html, /GetX Super 店/);
  assert.match(html, /GetX Plus 店/);
  assert.match(html, /独立单间/);
  assert.match(html, /会议室/);
  assert.match(html, /座位规模/);
});

test("server-renders the GetX equipment product page", async () => {
  const response = await render("/products/equipment");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>设备产品｜得到 GetX<\/title>/i);
  assert.match(html, /产品轮播图/);
  assert.match(html, /灯具/);
  assert.match(html, /桌子/);
  assert.match(html, /椅子/);
  assert.match(html, /全屋空气净化器/);
  assert.match(html, /基础设施/);
  assert.match(html, /产品规划中/);
});

test("keeps the finished site free of starter preview artifacts", async () => {
  const [page, layout, globals, siteHeader, locationMenu, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SiteHeader.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/LocationMegaMenu.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /得到 GetX/);
  assert.match(page, /北京 · 北京市（海淀区）/);
  assert.match(page, /LocationMegaMenu/);
  assert.match(siteHeader, /LocationMegaMenu/);
  assert.match(locationMenu, /className="mega-inner location-menu"/);
  assert.match(locationMenu, /slug: "beijing-haidian"/);
  assert.match(page, /淄博市（张店区 · 一店 \/ 二店）/);
  assert.match(page, /吉林 · 吉林市（船营区）/);
  assert.match(page, /济南市（历城区）/);
  assert.match(page, /武汉市（富华大厦店 · 区域待确认）/);
  assert.match(layout, /lang="zh-CN"/);
  assert.match(globals, /\.site-header\s*\{[^}]*position:\s*fixed/s);
  assert.match(globals, /\.mega-menu\s*\{[^}]*position:\s*fixed/s);
  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await access(new URL("../public/getx-logo.png", import.meta.url));
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});
