import { sitePath } from "./site-path";

export const newsItems = [
  {
    slug: "getx-first-anniversary",
    index: "01",
    category: "品牌动态",
    eyebrow: "1 周年 · 感恩同行",
    title: "GetX 一周年庆典圆满落幕",
    publishedAt: "2026 年 8 月 12 日",
    image: sitePath("/getx-space-window.jpg"),
    summary: "感谢每一位用户与我们共同走过这一段专注时光。GetX 将继续围绕空间、服务与学习体验持续完善。",
    paragraphs: [
      "从第一家空间投入使用，到越来越多用户把 GetX 作为日常学习与深度工作的固定选择，我们共同完成了品牌的第一个重要阶段。",
      "一周年不是终点。接下来，GetX 将继续优化座位体验、空间设施与会员服务，让每一次到店都更加稳定、安静和高效。",
    ],
  },
  {
    slug: "membership-system-upgrade",
    index: "02",
    category: "会员服务",
    eyebrow: "更多权益 · 更多专属体验",
    title: "GetX 会员体系全新升级上线",
    publishedAt: "2026 年 7 月 28 日",
    image: sitePath("/home-brand-story-v2.png"),
    summary: "新的会员体系将更多权益与更清晰的服务路径集中在一起，为长期学习和高频使用提供更连贯的体验。",
    paragraphs: [
      "本次升级围绕预约、到店、学习记录与会员权益展开，让用户可以更直观地了解自己的权益并完成常用操作。",
      "当前页面展示的是官网规划内容，后续将根据门店运营情况逐步补充真实会员等级、权益说明与使用规则。",
    ],
  },
  {
    slug: "jinan-yinxiangcheng-opening",
    index: "03",
    category: "门店动态",
    eyebrow: "新店开业 · 城市专属学习空间",
    title: "GetX 济南印象城店盛大开业",
    publishedAt: "2026 年 7 月 10 日",
    image: sitePath("/getx-space-focus.jpg"),
    summary: "GetX 持续拓展城市专属学习空间，为济南用户带来安静、明亮且能够自然进入专注状态的新门店。",
    paragraphs: [
      "新空间延续 GetX 对清晰分区、稳定照明与舒适座席的设计要求，同时增加适合短时阅读与长时学习的不同座位选择。",
      "门店地址、开放时间与预约方式将在正式运营信息确认后，通过官网与小程序同步更新。",
    ],
  },
  {
    slug: "nine-cities-development",
    index: "04",
    category: "品牌发展",
    eyebrow: "更多城市 · 即将抵达",
    title: "GetX 全国 9 城 25+ 门店稳步发展中",
    publishedAt: "2026 年 6 月 22 日",
    image: sitePath("/about-shared-space-v2.png"),
    summary: "从山东出发，GetX 正在更多城市建立稳定的共享学习空间，让高质量专注环境离用户更近。",
    paragraphs: [
      "GetX 将城市拓展与空间质量放在同等重要的位置，在选址、座位密度、设备配置和服务标准之间保持平衡。",
      "当前城市及门店数量为官网规划阶段的示例内容，正式数据将在各地门店信息确认后统一发布。",
    ],
  },
  {
    slug: "mini-program-launch",
    index: "05",
    category: "数字服务",
    eyebrow: "一键预约 · 更便捷的学习体验",
    title: "GetX 小程序正式上线",
    publishedAt: "2026 年 6 月 8 日",
    image: sitePath("/getx-space-private.jpg"),
    summary: "用户可以通过小程序查看门店、预约座位并管理学习安排，让从选择空间到入座的过程更加便捷。",
    paragraphs: [
      "小程序将门店查找、座位查看、时间选择与预约记录集中到同一条使用路径中，减少用户到店前的操作步骤。",
      "目前官网展示的是产品规划原型，后续会根据真实小程序功能补充下载入口、操作说明与服务范围。",
    ],
  },
] as const;

export type NewsItem = (typeof newsItems)[number];
