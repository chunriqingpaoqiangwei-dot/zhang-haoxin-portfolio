const asset = (name) =>
  `${import.meta.env.BASE_URL}assets/projects/${name}`;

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
    cover: asset("yeshanpo-vi-hero.webp"),
    coverAlt: "野山坡品牌户外广告应用",
    idea: "从山坡轮廓与沙棘簇生结构提炼三峰标志和四种辅助图形，让山野意象成为可重复、可扩展的日常视觉符号。",
    summary:
      "围绕“野山坡，是一种生活配方”的品牌主张，建立从标志、Slogan、标准色与辅助图形，到纸杯、瓶装、复合包装、手提袋及户外广告的 46 页完整 VI 规范。",
    deliverables: ["标志与 Slogan", "标准色系统", "辅助图形", "包装与广告"],
    tags: ["VI System", "Brand Identity", "Packaging", "OOH"],
    gallery: [
      {
        src: asset("yeshanpo-vi-hero.webp"),
        alt: "野山坡户外广告视觉应用",
      },
      {
        src: asset("yeshanpo-vi-logo.webp"),
        alt: "野山坡标志与 Slogan 组合系统",
      },
      {
        src: asset("yeshanpo-vi-color.webp"),
        alt: "野山坡标准色与辅助色系统",
      },
      {
        src: asset("yeshanpo-vi-pattern.webp"),
        alt: "野山坡层叠棘丘辅助图形",
      },
      {
        src: asset("yeshanpo-vi-cup.webp"),
        alt: "野山坡纸杯包装设计",
      },
      {
        src: asset("yeshanpo-vi-bottle.webp"),
        alt: "野山坡 PET 包装瓶设计",
      },
      {
        src: asset("yeshanpo-vi-packaging.webp"),
        alt: "野山坡复合包装设计",
      },
      {
        src: asset("yeshanpo-vi-bag.webp"),
        alt: "野山坡手提袋设计",
      },
    ],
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
    accent: "#647a43",
    theme: "earth",
    cover: asset("pasture-hero.webp"),
    coverAlt: "牧原古炙肚包肉包装系统展示",
    idea: "以长城、草原、羊群与山川构成北朝山水长卷，让食材溯源与古法炙烤成为可组合的包装叙事。",
    summary:
      "从北朝农牧交错的地域历史出发，融合青绿山水与现代插画语言，完成主包装、分包装和文化周边。古籍版式、印章标题与烫金工艺共同建立克制而精致的品牌气质。",
    deliverables: ["长卷插画", "主包装系统", "分包装", "文化周边"],
    tags: ["Packaging", "Illustration", "Print Craft"],
    gallery: [
      {
        src: asset("pasture-hero.webp"),
        alt: "牧原古炙礼盒与产品包装全景",
      },
      {
        src: asset("pasture-packaging.webp"),
        alt: "牧原古炙多规格包装陈列",
      },
      {
        src: asset("pasture-flat.webp"),
        alt: "牧原古炙包装平面与插画信息",
      },
      {
        src: asset("pasture-scroll.webp"),
        alt: "牧原古炙青绿山水长卷插画",
      },
      {
        src: asset("pasture-linework.webp"),
        alt: "牧原古炙山水线稿与纹样",
      },
    ],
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
    accent: "#d62d37",
    theme: "red",
    recommended: true,
    cover: asset("yandundun-identity.webp"),
    coverAlt: "烟墩墩 IP 形象设定与三视图",
    idea: "从工业遗产到“时光守护者”，让老厂区的红色烟囱以年轻、亲近的方式继续讲述城市故事。",
    summary:
      "以东郊记忆标志性的红色烟囱为原型，保留红白配色与格栅结构，用圆润敦实的形体弱化工业硬感，延展为覆盖城市海报、表情与文创衍生品的 IP 系统。",
    deliverables: ["IP 角色设定", "三视图 / 表情", "城市海报", "衍生品系统"],
    tags: ["Character IP", "Cultural Tourism", "Merchandise"],
    gallery: [
      {
        src: asset("yandundun-identity.webp"),
        alt: "烟墩墩 IP 形象设定与三视图",
      },
      {
        src: asset("yandundun-posters.webp"),
        alt: "烟墩墩东郊记忆城市海报系列",
      },
      {
        src: asset("yandundun-merch.webp"),
        alt: "烟墩墩文创衍生品系统",
      },
    ],
  },
  {
    id: "04",
    slug: "mychoose",
    title: "POWER GRIP",
    enTitle: "MYCHOOSE",
    subtitle: "MYCHOOSE 商品详情页与商业视觉",
    year: "2025—2026",
    type: "电商视觉 / 商品内容",
    role: "AI 场景 · 模特视觉 · 信息架构",
    accent: "#5f91b2",
    theme: "cool",
    cover: asset("mychoose-editorial.webp"),
    coverAlt: "MYCHOOSE 雪地靴模特与雪山场景",
    idea: "让抓地、防水与保暖不只停留在参数表中，而成为可以被感知的全天候出行体验。",
    summary:
      "围绕雪地靴的产品性能与材质价值，完成 AI 场景、模特视觉、详情页信息架构和多终端适配。核心卖点通过场景、剖面、图表与材质特写形成连续的购买叙事。",
    deliverables: ["AI 场景", "模特视觉", "详情页架构", "多终端适配"],
    tags: ["E-commerce", "AIGC Scene", "Product Story"],
    gallery: [
      {
        src: asset("mychoose-editorial.webp"),
        alt: "MYCHOOSE 雪地靴模特雪山场景",
      },
      {
        src: asset("mychoose-boot.webp"),
        alt: "MYCHOOSE 雪地靴产品视觉",
      },
      {
        src: asset("mychoose-model.webp"),
        alt: "MYCHOOSE 徒步模特场景",
      },
      {
        src: asset("mychoose-detail-grid.webp"),
        alt: "MYCHOOSE 商品详情页模块设计",
      },
      {
        src: asset("mychoose-detail-column.webp"),
        alt: "MYCHOOSE 商品详情页长图结构",
      },
    ],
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
