import { sitePath } from "./site-path";

export type NavItem = { label: string; href?: string; children?: NavItem[] };

const leaf = (label: string, slug: string): NavItem => ({ label, href: sitePath(`/explore/${slug}`) });

type ProductSlide = NavItem & {
  href: string;
  preview: { image: string; description: string };
};

export type ProductSection = Omit<NavItem, "children"> & { href: string; children: ProductSlide[] };

function productSlide(label: string, path: string, image: string, description: string, children?: NavItem[]): ProductSlide {
  return { label, href: sitePath(path), preview: { image: sitePath(image), description }, children };
}

export const newsCategories = [
  { label: "全部资讯", key: "all" },
  { label: "活动资讯", key: "events" },
  { label: "新店资讯", key: "stores" },
  { label: "品牌动态", key: "brand" },
  { label: "公益资讯", key: "community" },
] as const;

export function newsCategoryHref(key: (typeof newsCategories)[number]["key"]) {
  return sitePath(key === "all" ? "/news" : `/news/category/${key}`);
}

export const spaceSeriesNames = {
  standard: "GetX 标准空间",
  super: "GetX super 空间",
} as const;

export const productSections: ProductSection[] = [
  { label: "产品说明", href: sitePath("/explore/product-overview"), children: [
    productSlide("空间设计", "/products/spaces", "/product-focus-space.png", "从自然采光到座位分区，了解 GetX 的空间设计。", [leaf("美学设计", "aesthetic-design"), leaf("空间布局", "space-layout")]),
    productSlide("设施与系统", "/products/equipment", "/product-equipment-lamp.png", "了解座位设备、软件产品与空间智能。", [
      { label: "空间设备", href: sitePath("/products/equipment") }, leaf("小程序 & App", "app"), leaf("空间智能", "smart-space"),
    ]),
    productSlide("服务与活动", "/explore/services", "/product-public-space-v3.png", "从到店体验到日常空间管理，了解 GetX 的服务与活动。", [leaf("用户服务", "user-service"), leaf("环境与设施管理", "facility-management"), leaf("GetX 活动", "getx-events")]),
  ] },
  { label: "空间系列", href: sitePath("/products/spaces"), children: [
    productSlide(spaceSeriesNames.standard, "/products/spaces#getx", "/getx-space-focus.jpg", "共享座位，适合日常学习、阅读与深度工作。"),
    productSlide(spaceSeriesNames.super, "/products/spaces#super", "/product-private-room-v4.png", "在共享座位之外增设独立单间，适合需要更多私密性的场景。"),
  ] },
  { label: "GetX 会员", href: sitePath("/explore/membership"), children: [
    productSlide("会员制度", "/explore/membership-system", "/product-membership-cover.jpg", "了解 GetX 会员制度。"),
    productSlide("会员权益", "/explore/membership-benefits", "/product-public-space-v2.png", "查看 GetX 会员权益相关说明。"),
    productSlide("会员商城", "/explore/membership-store", "/product-member-store.jpg", "了解会员商城的后续开放信息。"),
  ] },
  { label: "GetX AI", href: sitePath("/explore/getx-ai"), children: [
    productSlide("职业规划", "/explore/career-planning", "/product-ai-cover.jpg", "梳理职业方向和下一步成长目标。"),
    productSlide("学业规划", "/explore/academic-planning", "/about-shared-space-v2.png", "围绕阶段目标，梳理学习安排。"),
    productSlide("技能规划", "/explore/skills-planning", "/product-skills-study.jpg", "明确想掌握的技能，规划练习路径。"),
  ] },
];

export const primaryNav = [
  { key: "products", label: "产品与服务", href: sitePath("/#products") },
  { key: "locations", label: "空间位置", href: sitePath("/#locations") },
  { key: "news", label: "GetX 资讯", href: sitePath("/news") },
  { key: "about", label: "关于 GetX", href: sitePath("/about") },
  { key: "join", label: "加入 GetX", href: sitePath("/join/team") },
] as const;

export const joinLinks = [
  { label: "加入团队", href: sitePath("/join/team") },
  { label: "开一家 GetX", href: sitePath("/join/open-a-getx") },
] as const;

export const explorePages = [
  { slug: "product-overview", title: "产品说明", description: "了解 GetX 的空间设计、设施与系统、服务与活动。" },
  { slug: "aesthetic-design", title: "美学设计", description: "空间色彩、材质与灯光氛围的更多介绍将陆续补充。" },
  { slug: "space-layout", title: "空间布局", description: "空间分区与使用场景的更多介绍将陆续补充。" },
  { slug: "app", title: "小程序 & App", description: "软件产品与实际已上线功能的说明将核实后补充。" },
  { slug: "smart-space", title: "空间智能", description: "空间智能能力的实际应用将核实后补充。" },
  { slug: "services", title: "服务与活动", description: "GetX 的用户服务、环境与设施管理及活动内容将陆续补充。" },
  { slug: "user-service", title: "用户服务", description: "具体服务内容将核实后补充。" },
  { slug: "facility-management", title: "环境与设施管理", description: "空间管理的具体内容将核实后补充。" },
  { slug: "getx-events", title: "GetX 活动", description: "品牌活动的实际内容将核实后补充。" },
  { slug: "membership", title: "GetX 会员", description: "会员制度、权益与商城的正式内容将核实后补充。" },
  { slug: "membership-system", title: "会员制度", description: "正式会员制度将核实后补充。" },
  { slug: "membership-benefits", title: "会员权益", description: "正式会员权益将核实后补充。" },
  { slug: "membership-store", title: "会员商城", description: "商城开放信息将核实后补充。" },
  { slug: "getx-ai", title: "GetX AI", description: "成长服务的实际功能将核实后补充。" },
  { slug: "career-planning", title: "职业规划", description: "实际可用服务将核实后补充。" },
  { slug: "academic-planning", title: "学业规划", description: "实际可用服务将核实后补充。" },
  { slug: "skills-planning", title: "技能规划", description: "实际可用服务将核实后补充。" },
] as const;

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

export const locationData: Record<string, ProvinceLocation> = {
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
