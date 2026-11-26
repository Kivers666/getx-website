import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} });
}

test("homepage keeps hero and shows the five requested sections in order", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const asset of ["home-immersive-1.jpg", "home-immersive-2.jpg", "home-immersive-3.jpg"]) assert.match(html, new RegExp(asset));
  for (const copy of ["学习与工作，本可以更舒适", "极佳的环境，让专注自然发生", "关于体验，我们从不妥协"]) assert.match(html, new RegExp(copy));
  const order = ["class=\"hero\"", "class=\"v2-brand-intro\"", "class=\"v2-presence\"", "class=\"v2-products\"", "class=\"v2-news\"", "id=\"site-footer\""];
  for (let index = 1; index < order.length; index++) assert.ok(html.indexOf(order[index - 1]) < html.indexOf(order[index]));
  for (const title of ["产品说明", "空间系列", "GetX 会员", "GetX AI", "资讯中心"]) assert.match(html, new RegExp(title));
  assert.match(html, /href="\/news\/sample-weekend-focus"/);
  assert.match(html, /活动资讯(?:<!-- -->)? · 示例/);
  assert.doesNotMatch(html, /GetX Plus|50000|10\+|GetX 一周年庆典圆满落幕/);
});

test("navigation destinations render and news categories filter the labeled samples", async () => {
  for (const path of ["/products/spaces", "/products/equipment", "/explore/product-overview", "/explore/aesthetic-design", "/explore/space-layout", "/explore/app", "/explore/smart-space", "/explore/services", "/explore/user-service", "/explore/facility-management", "/explore/getx-events", "/explore/membership", "/explore/membership-system", "/explore/membership-benefits", "/explore/membership-store", "/explore/getx-ai", "/explore/career-planning", "/explore/academic-planning", "/explore/skills-planning", "/join/team", "/join/open-a-getx", "/news?category=events", "/about", "/stores/zibo-1"]) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
  }
  const news = await (await render("/news?category=events")).text();
  assert.match(news, /href="\/news\/sample-weekend-focus"/);
  assert.match(news, /活动资讯(?:<!-- -->)? · 示例/);
  assert.doesNotMatch(news, /href="\/news\/sample-shared-bookshelf"/);
  assert.doesNotMatch(news, /GetX 一周年庆典圆满落幕/);

  const article = await render("/news/sample-shared-bookshelf");
  assert.equal(article.status, 200);
  assert.match(await article.text(), /本文为页面预览示例/);
});
