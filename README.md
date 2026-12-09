# 张皓欣｜视觉品牌设计师作品集

基于 React、React Router 与 Vite 的多页面个人作品集，使用本地视频、项目图集与响应式编辑排版完成。

## 本地运行

```bash
pnpm install
pnpm dev
```

生产构建与预览：

```bash
pnpm build
pnpm preview
```

完整质量检查：

```bash
pnpm qa
```

该命令会重新构建，并检查 8 档视口宽度、四个一级页面、项目详情路由、横向溢出、运行错误、导航高亮、移动端菜单、旧锚点迁移、作品集 PDF 与关键资源。若本机 Playwright 或浏览器不在默认运行时位置，可设置 `PLAYWRIGHT_MODULE_PATH` 或 `BROWSER_PATH`。

若本机 `4173` 端口被占用或受系统保留，可通过 `SITE_CHECK_PORT` 指定其他端口，例如 PowerShell 中使用 `$env:SITE_CHECK_PORT="4174"; pnpm check:site`。

## 页面结构

- `/`：全屏动态视频首屏、Marquee、简历简章与首页推荐作品。
- `/works`：6 组封面卡片、项目主题与完整作品集 PDF。
- `/works/:slug`：独立项目详情、图集切换与返回作品；MYCHOOSE 采用左侧完整详情长图与右侧自动产品图集的双栏案例结构。
- `/profile`：个人介绍、经历、教育与能力矩阵。
- `/contact`：联系主视觉与联系方式。

旧单页锚点会自动迁移到对应页面；全局 Header 和 Footer 由 `RootLayout` 共享。

桌面端内容区最大宽度为 1560px，并保留更大的左右页边距；平板与移动端
使用递减的响应式 gutter，所有 Header、页面和 Footer 保持同一对齐系统。

项目内容精选自 2026 作品集 PDF，完整 43 页版本可从项目区直接打开。

## 在线发布

仓库已配置 GitHub Pages 自动发布流程。推送到 `main` 分支后，GitHub Actions
会安装依赖、执行生产构建，并将 `dist/` 发布到 GitHub Pages。构建会生成
`404.html` 以支持项目详情深链；`base` 会根据 GitHub 仓库名或
`VITE_BASE_PATH` 自动设置。

## 修改内容

- 路由：`src/App.jsx`
- 全局布局与旧锚点迁移：`src/RootLayout.jsx`
- 页面：`src/pages/`
- 共享组件：`src/components/`
- 作品卡片组件：`src/components/ProjectArchiveCard.jsx`
- 首页招聘简章：`src/components/RecruiterBrief.jsx`
- 个人经历与能力数据：`src/data/profile.js`
- 项目案例与图集数据：`src/data/projects.js`
- 颜色、版式与动效：`src/styles.css`
- 首屏视频：`public/assets/hero-loop.webm`
- 首屏后备图：`public/assets/hero-poster.svg`
- 人物图：`public/assets/portrait.png`
- 项目作品图：`public/assets/projects/`
- MYCHOOSE 雪地靴长图、产品图与缩略图：`public/assets/projects/mychoose-case/`
- 完整作品集：`public/assets/2026-portfolio.pdf`
- 野山坡完整 VI 手册下载分片：`public/assets/yeshanpo-vi-guidelines/`
- 简历 PDF：`public/assets/zhang-haoxin-resume.pdf`

点击电话或微信信息会复制对应文本，邮箱与主要合作按钮使用邮件链接。
