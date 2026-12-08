# 张皓欣｜视觉品牌设计师作品集

基于 React + Vite 的单页个人作品集，使用本地视频、原创矢量项目封面与响应式编辑排版完成。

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

该命令会重新构建，并检查 7 档视口宽度、横向溢出、运行错误、项目数量、移动端导航、灯箱键盘焦点、作品集 PDF 与关键资源。若本机 Playwright 或浏览器不在默认运行时位置，可设置 `PLAYWRIGHT_MODULE_PATH` 或 `BROWSER_PATH`。

若本机 `4173` 端口被占用或受系统保留，可通过 `SITE_CHECK_PORT` 指定其他端口，例如 PowerShell 中使用 `$env:SITE_CHECK_PORT="4174"; pnpm check:site`。

## 页面结构

- 全屏动态视频首屏
- 个人介绍、联系方式、项目数据与经历时间线
- 6 组真实项目案例与可浏览高清图集
- 个人能力矩阵与工具清单
- 整屏联系收尾页

桌面端内容区最大宽度约 1700px，同时提供平板与移动端适配。

项目内容精选自 2026 作品集 PDF，完整 43 页版本可从项目区直接打开。

## 在线发布

仓库已配置 GitHub Pages 自动发布流程。推送到 `main` 分支后，GitHub Actions
会安装依赖、执行生产构建，并将 `dist/` 发布到 GitHub Pages。站点资源使用相对
路径，可同时适配自定义域名、用户主页和项目子路径。

## 修改内容

- 页面文案与项目数据：`src/App.jsx`
- 项目案例与图集数据：`src/data/projects.js`
- 颜色、版式与动效：`src/styles.css`
- 首屏视频：`public/assets/hero-loop.webm`
- 首屏后备图：`public/assets/hero-poster.svg`
- 人物图：`public/assets/portrait.png`
- 项目作品图：`public/assets/projects/`
- 完整作品集：`public/assets/2026-portfolio.pdf`

点击电话或微信信息会复制对应文本，邮箱与主要合作按钮使用邮件链接。
