import { newsCategories } from "./site-data";
import { sitePath } from "./site-path";

export type NewsCategory = (typeof newsCategories)[number]["key"];

type NewsItem = {
  slug: string;
  category: Exclude<NewsCategory, "all">;
  title: string;
  publishedAt: string;
  image: string;
  summary: string;
  paragraphs: readonly string[];
  sample?: true;
};

const sampleNewsItems: NewsItem[] = [
  {
    slug: "sample-weekend-focus",
    category: "events",
    title: "周末专注练习室",
    publishedAt: "2026-11-22",
    image: sitePath("/getx-space-window.jpg"),
    summary: "用一个上午完成一件想了很久的事，把周末留给专注。",
    paragraphs: ["这则示例展示了一场小型共学活动的形式。参与者可以提前写下任务，在两个专注时段里安静学习，再交流各自的进展与方法。"],
    sample: true,
  },
  {
    slug: "sample-new-space-preview",
    category: "stores",
    title: "一处新的学习空间，开放预览",
    publishedAt: "2026-11-19",
    image: sitePath("/product-focus-space.png"),
    summary: "从窗边座位到安静角落，看看一间新自习室如何为学习留出空间。",
    paragraphs: ["这则开店资讯示例展示了如何介绍门店动线、座位类型与照明。正式门店资讯会列出相应门店的地址、开放时间和预约方式。"],
    sample: true,
  },
  {
    slug: "sample-design-for-focus",
    category: "brand",
    title: "空间笔记：一张桌子如何让人更专注",
    publishedAt: "2026-11-16",
    image: sitePath("/getx-space-focus.jpg"),
    summary: "从桌面尺度到灯光角度，聊聊自习空间里容易被忽略的细节。",
    paragraphs: ["阅读、写作和电脑工作对桌面的需求不同。用桌面尺度、照明和收纳三个角度观察一张桌子，能更具体地理解学习时需要什么。"],
    sample: true,
  },
  {
    slug: "sample-shared-bookshelf",
    category: "community",
    title: "共享书架：把读过的书传下去",
    publishedAt: "2026-11-13",
    image: sitePath("/about-shared-space-v2.png"),
    summary: "为闲置书籍找一个新读者，让好内容在学习者之间流动。",
    paragraphs: ["共享书架的设想是邀请读者带来适合交换的书籍，写下一句推荐语，留给下一位读者。示例展示了这一公益活动的介绍方式。"],
    sample: true,
  },
  {
    slug: "sample-reading-notes",
    category: "events",
    title: "带一本书来：阅读笔记交流会",
    publishedAt: "2026-11-10",
    image: sitePath("/getx-space-private.jpg"),
    summary: "带上一段印象最深的文字，和同伴交换各自的阅读方法。",
    paragraphs: ["这则活动示例围绕阅读笔记展开。交流从每人带来的一段文字开始，再聊聊如何回顾、整理和应用这些笔记。"],
    sample: true,
  },
  {
    slug: "sample-space-tour",
    category: "stores",
    title: "新空间逛一圈：从入口到座位",
    publishedAt: "2026-11-07",
    image: sitePath("/product-public-space-v2.png"),
    summary: "沿着第一次到店的路线，熟悉休息区、储物区与学习区。",
    paragraphs: ["一篇到店指南可以从入口标识开始，依次介绍储物区、公共区域和座位布局，让第一次到访的人快速找到方向。"],
    sample: true,
  },
  {
    slug: "sample-quiet-corners",
    category: "brand",
    title: "空间笔记：一段安静的学习时光",
    publishedAt: "2026-11-03",
    image: sitePath("/home-brand-story-v3.png"),
    summary: "走进日常学习场景，看看座位分区与动线如何影响专注。",
    paragraphs: ["自习区和公共区之间的距离、走道宽度及座位朝向，都会影响学习时的感受。我们用这则示例记录观察空间的几个切入点。"],
    sample: true,
  },
  {
    slug: "sample-study-materials",
    category: "community",
    title: "学习资料交换计划",
    publishedAt: "2026-10-29",
    image: sitePath("/product-public-space-v4.png"),
    summary: "把用完的备考书和复习资料分享给下一位有需要的同学。",
    paragraphs: ["这则公益资讯示例介绍了一种资料交换形式。按照考试科目和适用阶段整理资料，可以方便下一位读者挑选。"],
    sample: true,
  },
];

export const publishedNewsItems: NewsItem[] = [];
export const newsItems = publishedNewsItems.length > 0 ? publishedNewsItems : sampleNewsItems;

export function getNewsCategoryLabel(category: NewsCategory) {
  return newsCategories.find(item => item.key === category)?.label;
}

export function formatNewsDate(date: string) {
  const [year, month, day] = date.split("-");
  return `${year} 年 ${Number(month)} 月 ${Number(day)} 日`;
}
