# 开发说明

面向后续维护（包括未来的自己）。这是一个 Astro 7 静态站点，由 GitHub Actions 构建后发布到 GitHub Pages。

## 目录结构

| 路径                                                    | 作用                                                                         |
| ------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `src/pages/`                                            | 路由入口：首页、文章、归档、实验室、统计、start、标签、RSS、搜索索引与 OG 图 |
| `src/components/`                                       | 可复用组件：导航、卡片、评论、星系画幅、轨道图版与星图背景                   |
| `src/layouts/BaseLayout.astro`                          | 文档骨架、主题/语言防闪烁脚本、OG/Twitter/JSON-LD 元信息与交互脚本           |
| `src/styles/global.css`                                 | 全站「Night Gallery」深浅双主题视觉系统与响应式样式                          |
| `src/utils/`                                            | 阅读时长与字数统计、目录语言划分、标签计数、OG 绘图与视图过渡名称            |
| `content/posts/`、`content/pages/`、`content/projects/` | Zod 严格校验的 Markdown 内容集合                                             |
| `scripts/`                                              | 构建期脚本（OG SVG→PNG 渲染、生成 Apple Touch Icon）                         |
| `public/`                                               | 静态文件（响应式星系背景 WebP、双主题工程示意图、Web Manifest）              |

## 内容约定

- 文章写在 `content/posts/`，frontmatter 由 `src/content.config.ts` 严格校验：`title`、可选 `titleEn`、可选 `subtitle`、可选 `subtitleEn`、`date`、`author`、`tags`、可选 `draft`、`featured`、可选 `plate`（例如 `orbital`）。多余字段会导致构建失败
- `start` 页的「从这里开始读」读取 `featured: true`，取最新最多三篇；不足一篇时构建报错
- 双语正文用 `.lang-zh` / `.lang-en` 块；内联文案用 `.zh-only` / `.en-only`；深浅双主题配图用 `.theme-dark-only` / `.theme-light-only`
- 目录（TOC）按正文所在的 `.lang-zh` / `.lang-en` 块划分，不再依赖汉字正则猜测
- 阅读时长与累计字数在 `src/utils/reading-time.ts` 按语言分别估算
- 标签页只为被至少 2 篇文章使用的标签生成（`src/utils/tags.ts` 的 `TAG_PAGE_MIN_POSTS`）
- 个人简介在 `content/pages/about.zh.md` 与 `content/pages/about.en.md`
- 项目卡片在 `content/projects/`：`title`、`summaryZh`、`summaryEn`、`category`、`status`、`started`、可选 `link`（严格校验）
- 不要提交 `dist/`、`node_modules/`、`.astro/`、`.cache/`、`.env` 或任何密钥

## 本地开发

```sh
npm ci             # 按 lock 文件安装依赖
npm run dev        # 本地开发服务器
npm run build      # 生产构建（astro build + 生成 OG PNG）
npx astro check    # Astro / TypeScript 诊断
npm run format:check
npm run preview    # 预览 dist 产物
```

## 评论区（Giscus）

标识符从环境变量读取，复制 `.env.example` 为 `.env` 后填写：

| 变量                        | 用途                                                |
| --------------------------- | --------------------------------------------------- |
| `PUBLIC_GISCUS_REPO`        | `owner/name` 形式的仓库                             |
| `PUBLIC_GISCUS_REPO_ID`     | 仓库 node ID，来自 [giscus.app](https://giscus.app) |
| `PUBLIC_GISCUS_CATEGORY`    | 讨论分类名，默认 `Announcements`                    |
| `PUBLIC_GISCUS_CATEGORY_ID` | 分类 node ID，来自 [giscus.app](https://giscus.app) |

主题与语言切换时，`BaseLayout.astro` 会通过 `postMessage` 同步更新 Giscus 的 `theme` 与 `lang`。

## 视觉系统与静态资源

配色与字体规范见 `DESIGN.md`，所有颜色变量集中在 `src/styles/global.css` 的 `html[data-theme="dark"]` 与 `html[data-theme="light"]`。

- **展示字体**：自托管 `@fontsource/instrument-serif`（品牌标识、英文大标题、大号数字）
- **界面与正文**：系统无衬线与衬线字栈，无重型中文字体子集依赖
- **首屏星系画幅**：`public/assets/backgrounds/claude-galaxy-860.webp`（19 KB）与 `claude-galaxy-1376.webp`（69 KB），在 `BaseLayout.astro` 中自动加 `preload`
- **OG 社交卡片**：构建后由 `scripts/generate-og-png.mjs` 通过 `@resvg/resvg-js` 渲染为 1200×630 PNG；CI 工作流会安装 `fonts-noto-cjk` 以保证线上中文渲染正常

## 部署

推送到 `master` 会触发 `.github/workflows/deploy.yml`：安装 `fonts-noto-cjk` → `npm ci` → `npm run format:check` → `npx astro check` → `npm run build` → 发布 `dist/` 到 GitHub Pages。
