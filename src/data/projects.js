const asset = (name) =>
  `${import.meta.env.BASE_URL}assets/projects/${name}`;

const publicAsset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

const yeshanpoViPages = Array.from({ length: 46 }, (_, index) => {
  const page = String(index + 1).padStart(2, "0");
  return {
    src: asset(`yeshanpo-vi-pages/page-${page}.webp`),
    thumb: asset(`yeshanpo-vi-pages/thumbs/page-${page}.webp`),
    alt: `野山坡品牌视觉识别规范手册第 ${index + 1} 页，共 46 页`,
    group: "完整 VI 手册",
    page: index + 1,
    width: 1994,
    height: 1099,
  };
});

const yandundunBoards = [
  {
    src: asset("yandundun-boards/page-01.webp"),
    thumb: asset("yandundun-boards/thumbs/page-01.webp"),
    alt: "烟墩墩 IP 形象展板：角色设定与三视图",
    group: "展板",
    kind: "board",
    width: 1899,
    height: 2658,
  },
  {
    src: asset("yandundun-boards/page-02.webp"),
    thumb: asset("yandundun-boards/thumbs/page-02.webp"),
    alt: "烟墩墩 IP 标准色、AIGC 流程与海报展板",
    group: "展板",
    kind: "board",
    width: 1899,
    height: 2658,
  },
  {
    src: asset("yandundun-boards/page-03.webp"),
    thumb: asset("yandundun-boards/thumbs/page-03.webp"),
    alt: "烟墩墩 IP 扩展应用与周边展板",
    group: "展板",
    kind: "board",
    width: 2003,
    height: 2753,
  },
];

const yandundunProcess = Array.from({ length: 34 }, (_, index) => {
  const page = String(index + 1).padStart(2, "0");
  return {
    src: asset(`yandundun-process/page-${page}.webp`),
    thumb: asset(`yandundun-process/thumbs/page-${page}.webp`),
    alt: `烟墩墩 IP 设计过程第 ${index + 1} 页，共 34 页`,
    group: "设计过程",
    kind: "process",
    width: 2000,
    height: 1125,
  };
});

const muyuanPages = [
  "项目封面与视觉定位",
  "包装设计阐述与产品展示",
  "北朝山水包装插画主图",
  "包装平面展开与核心产品视觉",
  "纸盒包装平面展开设计",
  "包装系列与杯装产品应用",
  "礼盒包装组合与品类应用",
  "多规格包装系统与周边",
].map((title, index) => ({
  src: asset(`muyuan-pages/page-${String(index + 1).padStart(2, "0")}.webp`),
  thumb: asset(
    `muyuan-pages/thumbs/page-${String(index + 1).padStart(2, "0")}.webp`,
  ),
  alt: `牧原古炙${title}`,
  group: index < 2 ? "项目陈述" : index === 2 ? "主视觉插画" : "包装设计",
  kind: "process",
  width: 2000,
  height: 1125,
}));

const mychooseLongDetail = Array.from({ length: 6 }, (_, index) => ({
  src: asset(
    `mychoose-case/long-detail-${String(index + 1).padStart(2, "0")}.webp`,
  ),
  alt: `MYCHOOSE 雪地靴完整商品详情长图第 ${index + 1} 段，共 6 段`,
  width: 769,
  height: 4410,
}));

const mychooseGallery = [
  {
    src: asset("mychoose-case/gallery-01.webp"),
    thumb: asset("mychoose-case/thumbs/gallery-01.webp"),
    alt: "MYCHOOSE 雪地靴左侧产品视图",
    group: "产品角度",
    width: 800,
    height: 800,
  },
  {
    src: asset("mychoose-case/gallery-02.webp"),
    thumb: asset("mychoose-case/thumbs/gallery-02.webp"),
    alt: "MYCHOOSE 雪地靴右侧产品视图",
    group: "产品角度",
    width: 800,
    height: 800,
  },
  {
    src: asset("mychoose-case/gallery-03.webp"),
    thumb: asset("mychoose-case/thumbs/gallery-03.webp"),
    alt: "MYCHOOSE 雪地靴后跟与结构视图",
    group: "产品角度",
    width: 800,
    height: 800,
  },
  {
    src: asset("mychoose-case/gallery-04.webp"),
    thumb: asset("mychoose-case/thumbs/gallery-04.webp"),
    alt: "MYCHOOSE 雪地靴俯视与羊毛内里",
    group: "产品角度",
    width: 800,
    height: 800,
  },
  {
    src: asset("mychoose-case/gallery-05.webp"),
    thumb: asset("mychoose-case/thumbs/gallery-05.webp"),
    alt: "MYCHOOSE 雪地靴正面产品视图",
    group: "产品角度",
    width: 800,
    height: 800,
  },
  {
    src: asset("mychoose-case/gallery-06.webp"),
    thumb: asset("mychoose-case/thumbs/gallery-06.webp"),
    alt: "MYCHOOSE 雪地靴防滑鞋底纹路",
    group: "产品角度",
    width: 800,
    height: 800,
  },
  {
    src: asset("mychoose-case/gallery-07.webp"),
    thumb: asset("mychoose-case/thumbs/gallery-07.webp"),
    alt: "MYCHOOSE 雪地靴防水性能测试",
    group: "性能验证",
    width: 800,
    height: 800,
  },
  {
    src: asset("mychoose-case/gallery-08.webp"),
    thumb: asset("mychoose-case/thumbs/gallery-08.webp"),
    alt: "MYCHOOSE 雪地靴踏水而行户外场景",
    group: "性能验证",
    width: 896,
    height: 1200,
  },
  {
    src: asset("mychoose-case/gallery-09.webp"),
    thumb: asset("mychoose-case/thumbs/gallery-09.webp"),
    alt: "MYCHOOSE POWER GRIP 升级版防滑底",
    group: "性能验证",
    width: 1156,
    height: 1656,
  },
];

export const projects = [
  {
    id: "01",
    slug: "yeshanpo",
    title: "野山坡",
    enTitle: "YESHANPO",
    subtitle: "沙棘饮品品牌视觉识别系统",
    year: "2025—2026",
    type: "VI 系统 / 品牌设计",
    role: "标志系统 · 辅助图形 · 包装与广告",
    accent: "#e89116",
    theme: "warm",
    recommended: true,
    cover: asset("yeshanpo-vi-pages/page-01.webp"),
    coverAlt: "野山坡品牌视觉识别规范手册封面",
    documentParts: Array.from({ length: 7 }, (_, index) =>
      publicAsset(
        `yeshanpo-vi-guidelines/part-${String(index + 1).padStart(2, "0")}.bin`,
      ),
    ),
    documentLabel: "完整 VI 手册 / 46 页 / 分段下载",
    idea: "从山坡轮廓与沙棘簇生结构提炼三峰标志和四种辅助图形，让山野意象成为可重复、可扩展的日常视觉符号。",
    summary:
      "围绕“野山坡，是一种生活配方”的品牌主张，建立从标志、Slogan、标准色与辅助图形，到纸杯、瓶装、复合包装、手提袋及户外广告的 46 页完整 VI 规范。",
    deliverables: ["标志与 Slogan", "标准色系统", "辅助图形", "包装与广告"],
    tags: ["VI System", "Brand Identity", "Packaging", "OOH"],
    gallery: yeshanpoViPages,
  },
  {
    id: "02",
    slug: "pasture",
    title: "牧原古炙",
    enTitle: "PASTURE / ANCIENT ROAST",
    subtitle: "齐民胡炮肚包肉品牌包装",
    year: "2025—2026",
    type: "包装设计 / 插画",
    role: "包装设计 · 长卷插画 · 工艺执行",
    pageSummary: "08 PAGES / FULL CASE",
    accent: "#647a43",
    theme: "earth",
    cover: asset("muyuan-pages/page-01.webp"),
    coverAlt: "牧原古炙齐民胡炮肚包肉品牌包装设计封面",
    idea: "以长城、草原、羊群与山川构成北朝山水长卷，让食材溯源与古法炙烤成为可组合的包装叙事。",
    summary:
      "从北朝农牧交错的地域历史出发，融合青绿山水与现代插画语言，完成主包装、分包装和文化周边。古籍版式、印章标题与烫金工艺共同建立克制而精致的品牌气质。完整案例以 8 页篇幅呈现从设计策略、插画长卷到包装落地的全过程。",
    deliverables: ["长卷插画", "主包装系统", "分包装", "文化周边"],
    tags: ["Packaging", "Illustration", "Print Craft"],
    gallery: muyuanPages,
  },
  {
    id: "03",
    slug: "yandundun",
    title: "烟墩墩",
    enTitle: "YANDUNDUN",
    subtitle: "重庆东方正火文化 IP",
    year: "2025",
    type: "IP 设计 / 文创",
    role: "IP 设定 · 角色视觉 · 衍生应用",
    pageSummary: "03 BOARDS + 34 PROCESS",
    accent: "#d62d37",
    theme: "red",
    recommended: true,
    cover: asset("yandundun-cover-card.webp"),
    coverAlt: "东郊记忆烟墩墩 IP 形象展板封面",
    idea: "从工业遗产到“时光守护者”，让老厂区的红色烟囱以年轻、亲近的方式继续讲述城市故事。",
    summary:
      "以东郊记忆标志性的红色烟囱为原型，保留红白配色与格栅结构，用圆润敦实的形体弱化工业硬感，延展为覆盖城市海报、表情与文创衍生品的 IP 系统。项目以 3 张完整展板与 34 页设计过程组成。",
    deliverables: ["IP 角色设定", "三视图 / 表情", "城市海报", "衍生品系统"],
    tags: ["Character IP", "Cultural Tourism", "Merchandise"],
    gallery: [...yandundunBoards, ...yandundunProcess],
  },
  {
    id: "04",
    slug: "mychoose",
    title: "POWER GRIP",
    enTitle: "MYCHOOSE",
    subtitle: "MYCHOOSE 雪地防水靴商品详情",
    year: "2026",
    type: "电商视觉 / 详情页设计",
    role: "AI 场景 · 商品视觉 · 信息架构 · 长图编排",
    accent: "#5f91b2",
    theme: "cool",
    pageSummary: "01 FULL DETAIL + 09 GALLERY",
    cover: asset("mychoose-case/gallery-09.webp"),
    coverAlt: "MYCHOOSE POWER GRIP 雪地靴升级版防滑底",
    autoplayDuration: 3200,
    idea: "把防滑、防水与保暖从抽象参数转译为冰面、水流与鞋底结构的直观证据，建立一条完整的性能说服链。",
    summary:
      "围绕 KAPIBALA 雪地防水靴，以“全天候出行”为主线重构商品详情：先用多角度产品图建立外观认知，再通过防水测试、踏水场景、鞋底深度对比与抓地力解析逐层证明性能，最后以材质、尺码与商品展示完成购买闭环。完整长图独立呈现，功能图片组成右侧自动图集。",
    deliverables: ["完整商品详情长图", "多角度产品图", "防水与抓地场景", "多终端详情适配"],
    tags: ["E-commerce", "AIGC Scene", "Product Detail", "Performance Story"],
    longDetail: {
      title: "完整商品详情长图",
      eyebrow: "01 / FULL DETAIL",
      note: "独立滚动浏览 · 不参与自动轮播",
      images: mychooseLongDetail,
    },
    gallery: mychooseGallery,
  },
  {
    id: "05",
    slug: "smooth",
    title: "顺滑生活",
    enTitle: "SMOOTH MOTION",
    subtitle: "创意海报与户外广告",
    year: "2025",
    type: "创意海报 / 户外",
    role: "概念构思 · 图形设计 · 场景合成",
    accent: "#05bdbc",
    theme: "fresh",
    recommended: true,
    cover: asset("smooth-outdoor.webp"),
    coverAlt: "顺滑生活系列户外海报",
    idea: "用滑梯、荷叶与鱼群构成三组超现实隐喻，把“顺滑、无痕、自如”的感受变成一眼可读的日常奇观。",
    summary:
      "以轻盈、连续的线条塑造三种顺滑体验，在青绿蓝的高饱和色彩中建立系列识别。海报进一步适配真实街区场景，验证图形从屏幕到户外媒介的传播张力。",
    deliverables: ["创意概念", "系列海报", "图形系统", "户外场景"],
    tags: ["Poster Series", "Graphic System", "Out-of-home"],
    gallery: [
      {
        src: asset("smooth-outdoor.webp"),
        alt: "顺滑生活系列海报户外场景",
      },
      {
        src: asset("smooth-poster-01.webp"),
        alt: "顺滑生活滑梯主题海报",
      },
      {
        src: asset("smooth-poster-02.webp"),
        alt: "顺滑生活荷叶主题海报",
      },
      {
        src: asset("smooth-poster-03.webp"),
        alt: "顺滑生活鱼群主题海报",
      },
    ],
  },
  {
    id: "06",
    slug: "lixing",
    title: "立兴",
    enTitle: "LIXING",
    subtitle: "场景化商业海报与户外投放",
    year: "2025",
    type: "商业海报 / 户外",
    role: "核心概念 · 场景构建 · 户外适配",
    accent: "#7e5879",
    theme: "plum",
    cover: asset("lixing-outdoor-01.webp"),
    coverAlt: "立兴巧克力产品场景化户外广告",
    idea: "把产品造型嵌入电量、动力与体力三种生活状态，用连续隐喻构建一套高记忆度的功能传播。",
    summary:
      "围绕“电量告急、动力见底、身疲力竭”三种场景，将巧克力产品转译为手机、充电桩与软枕。系列海报统一使用低饱和背景与克制留白，并完成多版户外媒介适配。",
    deliverables: ["核心概念", "系列海报", "场景建模", "户外适配"],
    tags: ["Commercial Poster", "3D Scene", "Outdoor"],
    gallery: [
      {
        src: asset("lixing-outdoor-01.webp"),
        alt: "立兴系列户外广告城市场景",
      },
      {
        src: asset("lixing-poster-01.webp"),
        alt: "立兴电量告急主题海报",
      },
      {
        src: asset("lixing-poster-02.webp"),
        alt: "立兴动力见底主题海报",
      },
      {
        src: asset("lixing-poster-03.webp"),
        alt: "立兴身疲力竭主题海报",
      },
      {
        src: asset("lixing-outdoor-02.webp"),
        alt: "立兴户外广告第二场景",
      },
      {
        src: asset("lixing-outdoor-03.webp"),
        alt: "立兴户外广告第三场景",
      },
    ],
  },
];
