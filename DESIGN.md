# Bruce Log — UI/UX Design System Specification (`DESIGN.md`)

> **Version**: 2.2 ("Observatory Workbench" — Complete v2 Architecture)
> **Role**: Senior Frontend Design Director Canonical Specification
> **Inputs**: Synthesizes `motion-aesthetics-review.md` empirical site audit (P0–P2) with the **Linear Minimalism × Bento Grid × Dual-Theme × 60fps Precision Motion Suite**
> **Scope**: `lpiney.github.io` (Astro 7 Static Blog — Robotics, Indie Games, Curious Tech & Three Expanding Orbits)
> **Content Mandate**: **保留原站全部文字内容、双语表达与文章/项目资产；仅对 UI 框架、空间网格、色彩排版与动效质感进行彻底重构**
> **Status**: Approved — Implementing Final Architecture (Glass Rework + Step 3 Bento + Step 4 Precision Motion)

---

## 1. 风格定位：极简工程克制 × 观测台 Bento 模块化 (Aesthetic Direction)

### 1.1 核心设计命题

现有站点拥有非常鲜明且真诚的个人表达（“离开世界之前，一切都是过程”、「关于机器人、独立游戏与那些值得反复思考的科技」、三条正在展开的轨道：**宇宙档案 / 科技·思考实验 / 次元档案**），但受限于早期模板化框架：巨幅 `6.8rem` 标题占满首屏、整卡机械上下晃动、纯白 `2px` 刺眼卡片顶边，以及单调纵向堆叠的大卡片，掩盖了内容本身的锋芒与耐读性。

本次升级遵循 **“内容零损耗，框架大重构”** 原则：**完整保留原站所有中英文案、文章正文（`content/posts/`）、个人介绍（`content/pages/`）与实验室项目（`content/projects/`）**，将承载它们的 UI/UX 框架彻底升级为 **“Observatory Workbench（静谧观测台与精密工作台）”**——融合 **Linear 的极简克制**、**Bento Grid 的模块化质感**，并提纯原有的 **宇宙轨道遥测（Cosmic Archive）** 视觉符号：

1. **Linear 式的极简克制（Minimalist Precision）**
   - **明度分层取代重装饰**：摒弃浮夸阴影、刺眼纯白顶线与高噪点全屏摄影背景；依靠 **4 级微差表面色阶（Surface Elevation）**、**1px Alpha 半透明细腻边框** 与 **顶边 `1px` 内高光（Specular Rim）** 塑造阳极氧化金属与光学玻璃般的冷静质感。
   - **高信噪比密度**：导航栏收敛至 `56px`；元信息全面采用等宽对齐数字（`tabular-nums`）；用结构对齐代替冗余留白。

2. **Bento Grid 的模块化质感（Modular Bento Architecture）**
   - **12 列非对称拼图**：打破单一纵向流式旧框架，首屏将原站的 **使命宣言（Mission 01）、动态宇宙档案轨道仪（Cosmic Archive）、三条正在展开的轨道入口（Start Here）、最新信号（Latest Signals）与正在运行的实验（Lab）** 重组进紧凑咬合的 `12` 列 Bento 网格。
   - **严整圆角纪律**：顶层 Bento 模块统一 `14px`，内部嵌套块（代码块、嵌图、搜索栏）`8px`，标签与按钮 `6px`，彻底终结过去直角统计格、无圆角专栏卡与 `999px` 胶囊混用的割裂感（对应审查报告 P2-4）。

3. **高品质深浅双模（Dual-Theme First-Class Parity）**
   - **默认深色模式（Deep Charcoal Observatory · 拒绝 `#000000` 纯黑）**：纯黑在 OLED 屏上会产生高对比眩光与汉字笔画光晕。底层画布采用带有极微弱冷板岩底色的深炭灰 `#0C0D10`，卡片与浮层依 `#111318` → `#15181E` → `#1B1F27` 逐级微亮；仅在页首保留极淡的 `88px` 坐标暗格（遮罩渐隐）与天顶微光，让长文阅读区纯净沉静。
   - **柔和浅色模式（Warm Alabaster Manual · 拒绝 `#FFFFFF` 刺眼纯白底）**：底层画布采用温润的暖调宣纸灰白 `#F6F5F2`，Bento 卡片落于 `#FCFBF9` / `#FFFFFF`，配 `rgba(22, 23, 26, 0.085)` 细腻墨线边框与极轻环境接触影，呈现工业设计手册与精密技术单行本的纸质触感。

---

## 2. 色彩系统与语义化 Token (Color System & Semantic Tokens)

所有组件严禁硬编码色值，统一消费基于 `html[data-theme="dark" | "light"]` 切换的语义化 CSS Custom Properties，并同步声明原生 `color-scheme`（彻底根治审查报告 P0-1/P0-2 中原生按钮黑字、浅色滚动条与搜索控件违和问题）。

### 2.1 背景与卡片表面层级 (Surface Hierarchy)

| 语义 Token           | Dark Mode（默认 · 深炭灰）                      | Light Mode（柔和暖白）                          | 用途规范                                                                    |
| :------------------- | :---------------------------------------------- | :---------------------------------------------- | :-------------------------------------------------------------------------- |
| `--bg-canvas`        | `#0C0D10`                                       | `#F6F5F2`                                       | 页面根背景（禁用 `#000000` 与 `#FFFFFF`）                                   |
| `--bg-subtle`        | `#111318`                                       | `#EFECE6`                                       | 内凹槽位：代码块底、行内代码底、搜索框常态、统计槽                          |
| `--bg-surface`       | `#15181E`                                       | `#FCFBF9`                                       | 标准 Bento 卡片底色、文章目录面板、引用提示框                               |
| `--bg-surface-hover` | `#1B1F27`                                       | `#FFFFFF`                                       | 卡片 `:hover` 提亮层、归档列表悬停行                                        |
| `--bg-instrument`    | `linear-gradient(160deg, #181926, #11131A 72%)` | `linear-gradient(160deg, #F0EFEA, #E7E5DF 72%)` | 首页轨道遥测 Bento 卡专属底色（修正旧版 `#28262c` 死灰沉闷感，见审查 P2-5） |
| `--bg-glass`         | `rgba(12, 13, 16, 0.56)`                        | `rgba(246, 245, 242, 0.64)`                     | 顶部粘性通透毛玻璃导航栏底色（配合 `blur(22px) saturate(185%)`）            |

### 2.2 四级文字色阶与对比度 (Typography Ink Scale)

| 语义 Token       | Dark Mode | Light Mode | WCAG 对比度         | 用途规范                                           |
| :--------------- | :-------- | :--------- | :------------------ | :------------------------------------------------- |
| `--fg-primary`   | `#ECECEE` | `#16171A`  | `15.6:1` / `15.4:1` | H1–H3 标题、卡片主标题、激活导航、返回顶部按钮图标 |
| `--fg-body`      | `#CACDD4` | `#2B2E36`  | `11.5:1` / `11.8:1` | 文章长文正文（较主标题降半度明度，久读不刺眼）     |
| `--fg-secondary` | `#9196A3` | `#585C68`  | `6.1:1` / `5.9:1`   | 卡片副标题/摘要、未激活导航、目录条目、图注        |
| `--fg-muted`     | `#686D7A` | `#797E8B`  | `4.5:1` / `4.5:1`   | 时间戳、阅读时长、代码行号、页脚版权说明           |

### 2.3 1px 细腻边框与光学高光 (1px Hairline Borders)

| 语义 Token          | Dark Mode                    | Light Mode                  | 用途规范                                             |
| :------------------ | :--------------------------- | :-------------------------- | :--------------------------------------------------- |
| `--border-subtle`   | `rgba(255, 255, 255, 0.055)` | `rgba(22, 23, 26, 0.06)`    | 导航栏底线、列表行分割线、代码块顶栏分割线、页脚顶线 |
| `--border-default`  | `rgba(255, 255, 255, 0.085)` | `rgba(22, 23, 26, 0.095)`   | Bento 卡片、输入框、标签默认 `1px` 轮廓              |
| `--border-hover`    | `rgba(255, 255, 255, 0.17)`  | `rgba(22, 23, 26, 0.19)`    | Bento 卡片与可点击标签悬停态边框色                   |
| `--border-specular` | `rgba(255, 255, 255, 0.06)`  | `rgba(255, 255, 255, 0.88)` | 卡片顶部 `inset 0 1px 0` 光学倒角微高光              |

### 2.4 克制的强调色与三轨道辅助色 (Accent & Orbit Micro-Palette)

延续 Bruce Log 标志性的朱砂珊瑚色基因，校准为双模皆满足 AA 对比度的 **工业信号朱砂（Signal Vermilion）**，同时统一三轨道语义色以取代过去突兀的 `2px` 纯白顶边（对应审查报告 P2-3）：

- **主强调色（Signal Vermilion）**：
  - `--accent`: Dark `#E06348` / Light `#C6452A`
  - `--accent-tint`: Dark `rgba(224, 99, 72, 0.12)` / Light `rgba(198, 69, 42, 0.09)`（用于 `::selection` 选区高亮、激活态微底色、代码块高亮行）
  - `--accent-border`: Dark `rgba(224, 99, 72, 0.32)` / Light `rgba(198, 69, 42, 0.28)`
  - **克制使用铁律**：全屏占比 `< 8%`，仅用于在线呼吸点（`.pulse`）、当前导航指示线、卡片悬停左侧 `2px` 唤醒线、焦点环与正文链接下划线。
- **三条轨道低饱和语义色（Three Expanding Orbits · 承接原站 `start.astro` 设定）**：
  - `--orbit-space`（`ORBIT 01` · 宇宙档案 / Cosmic archive）：Dark `#8E9BF0` / Light `#4453B8`
  - `--orbit-ai`（`ORBIT 02` · 科技·思考实验 / Tech·Field notes）：Dark `#E2886B` / Light `#B95232`
  - `--orbit-play`（`ORBIT 03` · 次元档案 / Fiction archive）：Dark `#78BE9A` / Light `#2D7A55`

---

## 3. 字体与中英混排规范 (Typography & Bilingual Typesetting)

融合审查报告 P2-1、P2-2、P2-8 的排印诊断，建立兼顾 **现代工程利落感** 与 **长文人文阅读呼吸感** 的双语排版体系。

### 3.1 三级字体栈配置 (Font Families)

1. **主力界面与工程无衬线（`--font-sans`）**

   ```css
   --font-sans:
     'Inter', 'MiSans', 'MiSans Subset', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei UI', 'Noto Sans SC',
     system-ui, -apple-system, sans-serif;
   ```
   - 应用于导航、Bento 卡片界面、密集列表与系统说明，复用现有 `misans-ui-subset.woff2` 极速子集字体。

2. **人文标题与长文衬线（`--font-serif` · 中文字体防回退约束）**

   ```css
   --font-serif:
     'Iowan Old Style', 'Newsreader', 'Palatino Linotype', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', Georgia,
     serif;
   ```
   - **中文字体防回退强约束**：`--font-serif` **仅在项目显式引入 `Noto Serif SC` 网络子集时**才应用于中文大标题；若追求零外部字体阻塞（默认方案），中文标题与 Bento UI 统一使用 `Inter + MiSans`（`--font-sans`），严禁 Windows 回退到系统默认点阵宋体（`SimSun`）。`--font-serif` 仅保留给英文引文或已确认加载子集的随笔装饰位。

3. **代码、标签与遥测等宽（`--font-mono`）**
   ```css
   --font-mono:
     'JetBrains Mono', 'Geist Mono', 'SFMono-Regular', 'Cascadia Code', 'Fira Code', Menlo, Consolas, monospace;
   ```
   - 应用于代码块、行内代码、日期编号、阅读时长、分类标签（Tags）与统计数字，强制开启 `font-variant-numeric: tabular-nums slashed-zero;`。

### 3.2 中英混排参数矩阵（字重 · 行高 1.7+ · 分流字距）

针对审查报告指出的“拉丁负字距 `-0.055em` 把中文标题压紧”与“正文 `+0.02em` 让英文偏松”问题，依托 `html[data-lang="zh" | "en"]` 实施**双语精准分流**：

| 排版元素                        | 字号规范                        | 字重 (ZH / EN) | 行高 (ZH / EN)          | 字间距 (ZH / EN)               | 关键排版约束                                                                   |
| :------------------------------ | :------------------------------ | :------------- | :---------------------- | :----------------------------- | :----------------------------------------------------------------------------- |
| **首屏 / 页面主标题 (`h1`)**    | `clamp(2.1rem, 4vw, 3.1rem)`    | `600` / `550`  | `1.20` / `1.10`         | **`-0.01em`** / **`-0.038em`** | 收敛原 `6.8rem` 巨字压迫感；开启 `text-wrap: balance`                          |
| **文章页主标题 (`article h1`)** | `clamp(1.85rem, 3.4vw, 2.6rem)` | `600` / `600`  | `1.24` / `1.15`         | **`-0.01em`** / **`-0.03em`**  | 共享 `view-transition-name: post-<slug>`                                       |
| **Bento 模块 / 正文 `h2`**      | `clamp(1.2rem, 1.8vw, 1.45rem)` | `600` / `600`  | `1.35` / `1.26`         | `-0.005em` / `-0.02em`         | 正文 `h2` 上距 `2.3em`、下距 `0.7em`（上松下紧）                               |
| **次级卡片标题 / 正文 `h3`**    | `1.0625rem` (`17px`)            | `600` / `600`  | `1.42` / `1.34`         | `0` / `-0.012em`               | 禁止使用 `700+` 重粗体以免汉字笔画糊连                                         |
| **长文阅读正文 (`.prose`)**     | `1.05rem` (`16.8px`)            | `400` / `400`  | **`1.80`** / **`1.72`** | **`+0.015em`** / **`0`**       | **严格满足 `1.7+` 行高**；开启 `text-wrap: pretty` 与 `text-autospace: normal` |
| **Bento 卡片摘要**              | `0.92rem` (`14.7px`)            | `400` / `400`  | `1.62` / `1.56`         | `+0.005em` / `0`               | 副标题与行动按钮**上下分行排列**，杜绝末行两字孤悬（审查 P2-2）                |
| **多行代码块 (`pre code`)**     | `0.85rem` (`13.6px`)            | `400`          | `1.68`                  | `0`                            | Tab 缩进 `2` 空格，超出横向平滑滚动                                            |
| **微标签 / Eyebrow 元信息**     | `0.75rem` (`12px`)              | `500`          | `1.30`                  | `+0.06em` / `+0.08em`          | `display: flex; gap: 8px;` 消除 `日期•标签` 拥挤粘连（审查 P0-7）              |

> **深色屏显抗锯齿校准**：`html[data-theme="dark"]` 强制声明 `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;`，消除 macOS 深底浅字次像素渲染造成的汉字发胖。

### 3.3 代码块与等宽标签组件规范 (Code & Tag Specs)

1. **代码块（Fenced Code Block）**
   - **外观**：圆角 `8px`，底色 `var(--bg-subtle)`，外框 `1px solid var(--border-default)`。
   - **顶栏（Header Bar）**：高 `32px`，底分割线 `1px solid var(--border-subtle)`，左侧显示等宽语言名（如 `astro`、`python`、`c++`），右侧内置悬停渐显的 `Copy` 按钮（复制成功后切换为 `--accent` 色的 `Copied ✓`）。
   - **双主题 Shiki 高亮**：配置 Astro `markdown.shikiConfig.themes` 同时输出深浅双色 Token（`github-dark-default` / `github-light-default`），随主题零延迟切换。
2. **行内代码（Inline Code）**
   - `0.86em var(--font-mono)`，底色 `var(--bg-subtle)`，边框 `1px solid var(--border-subtle)`，圆角 `5px`，内边距 `0.14em 0.42em`，文字色 `var(--fg-primary)`。
3. **分类与技术标签（Tags / Chips）**
   - 统一采用 Linear 风格**微倒角矩形标签**（高 `24px`，`padding: 0 8px`，`border-radius: 6px`，`12px var(--font-mono)`），常态底色 `var(--bg-subtle)` + `1px solid var(--border-default)`；有聚合页的链接标签 `:hover` 时边框切换为 `var(--accent-border)`、文字切换为 `var(--accent)`；单篇非链接标签保持静态克制外观。

---

## 4. Bento Grid 空间编排与存量缺陷清零 (Layout & Audit Fixes)

### 4.1 12 列 Bento 首页结构升级 (`1120px` 容器，`16px` 栅格间距)

将原首页的全部既有文案与信息模块重组为高密度、模块化的 **12 列 Bento Grid**（不删改原本文案语气，重构空间骨架）：

```text
+-------------------------------------------------------------------------+
| [✦ BRUCE.LOG]   首页  从这里开始  归档  实验室  关于    [中/EN]  [☾/☀]  | <- 56px 毛玻璃顶栏
+-----------------------------------------------+-------------------------+
| [8 Cols · Hero Mission Bento Cell]            | [4 Cols · Cosmic Card]  |
| ● 任务控制中心 · 在线   MISSION 01 / ONGOING  | COSMIC ARCHIVE          |
| 离开世界之前，一切都是【过程】                |      . - - - .          |
| 关于机器人、独立游戏与那些值得反复思考的科技。|    /   ( ✦ )   \  ●     |
| [浏览文章 ↓]   [从这里开始 ↗]   [RSS ↗]       |      ' - - - '          |
|                                               | STATUS: CURIOUS · 24.05 |
+-----------------------+-----------------------+-------------------------+
| [4 Cols · Orbit 01]   | [4 Cols · Orbit 02]   | [4 Cols · Orbit 03]     |
| ✦ ORBIT 01            | ◎ ORBIT 02            | ✧ ORBIT 03              |
| 宇宙档案              | 科技 / 思考实验       | 次元档案                |
| 火箭、成长与长期主义。| 工具、系统与更好的提问| 动画、漫画、小说、游戏… |
+-----------------------+-----------------------+-------------------------+
| [8 Cols · 最新信号 Latest Signals]            | [4 Cols · 正在运行的实验]|
| 01 · 2026-07-11 · SPACE · 19 分钟             | WORK IN PROGRESS        |
| SpaceX：把火箭从一次性产品变成可迭代系统    ↗ | ▸ Train Cat             |
| 02 · 2026-05-30 · AI · 08 分钟                | ▸ Invoice Runner        |
| 03 · 2026-05-28 · ESSAY · 04 分钟             | ▸ Chinese Chess Agent   |
| [查看全部归档 ↗]                              | [进入实验室 Lab ↗]      |
+-----------------------------------------------+-------------------------+
| © 2026 BRUCE LOG                                      以好奇心持续运行  | <- 全局统一 Footer
+-------------------------------------------------------------------------+
```

### 4.2 移动端首屏优先级与文章页阅读骨架 (Responsive & Article Reading Skeleton)

1. **移动端首屏优先级（`< 768px`）**
   - 视口 `< 768px` 时，首页 Bento 栅格切换为单列垂直排列（`grid-template-columns: 1fr`）。
   - Cosmic 轨道卡收缩为 `<= 140px` 高度的横向紧凑状态条（或移至「最新信号」下方），严格避免移动端首屏被纯装饰模块占满，优先露出使命标题、导航动作与核心内容入口。

2. **文章页阅读骨架（`/posts/[slug]`）**
   - **最佳行宽锁定**：正文容器 `.prose` 严格锁定 `max-width: 68ch`（居中或双栏主列）。
   - **响应式目录导览**：视口 `>= 1120px` 时，正文右侧配 `220px` 粘性（`position: sticky`）Scroll-Spy 目录，随滚动高亮当前章节；`< 1120px`（含移动端）自动切换为正文顶部的原生 `<details>` 折叠目录。
   - **Markdown 富内容统一样式**：
     - **表格（`table`）**：外层或表格自身支持横向平滑滚动（`overflow-x: auto`），`1px solid var(--border-default)` 细边线、表头 `--bg-subtle` 与等宽数字对齐。
     - **引用与提示框（`blockquote` / Callout）**：左侧 `2px solid var(--accent)` 竖向信号线，配 `--bg-surface` 微底色与内边距。
     - **图片画框（`<figure>` / 独立 `img`）**：`1px solid var(--border-default)` 边框、`8px` 圆角、居中次级色 `<figcaption>` 图注。

### 4.3 审查报告 P0 / P2 结构与一致性强制准则

1. **全局页脚统一与避让（P0-1 / P0-6）**：抽离共用 `Footer.astro` 注入 `BaseLayout.astro`，覆盖全部路由；视口 `< 1260px` 时页脚右侧预留 `64px` 安全内边距，确保右下角悬浮回到顶部按钮 `↑` 绝不遮挡页脚文字。
2. **开始页链接归位与三轨着色（P0-3 / P2-3 / P2-4）**：`/start/` 底部导览卡“阅读 SpaceX 长文 ↗”严格归入 `#space`（宇宙档案）；三张专栏卡补齐 `14px` 圆角、`1px` 默认边框及对应轨道色顶边（`--orbit-space` / `--orbit-ai` / `--orbit-play`）。
3. **奇数网格自适应与粘性星球（P2-7）**：`/lab/` 等双列或多列 Bento 网格遇到奇数尾卡时自动跨列铺满（或按主次权重分配 `8+4` / `6+6`），消除右下角空缺黑洞；`/about/` 左侧轨道星球在桌面端设置 `position: sticky; top: 108px;`，消除长文下方的左侧空白断层；`/archive/` 搜索栏宽度与下方列表容器对齐一致。
4. **文章内嵌 SVG 技术图表规范（P0-5）**：所有节点圆框/方框内文字字号控制在 `11px–14px`、字距 `0.5px–1.5px`，保留不少于 `14%` 内边距安全区，杜绝跨平台字体回退导致文字撞线溢出；图表外框适配深浅双模底色边框。

---

## 5. 动效、材质与交互规范 (Motion, Materiality & Page Transitions)

结合审查报告 P1 全量动效升级建议与 Linear 物理交互标准，让每一处动态都具备**工程指示意义**而非廉价炫技。

### 5.1 缓动曲线与属性白名单 (Physics & Property Whitelist)

```css
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); /* 敏捷起动、柔和刹停（卡片上浮、入场、视图切换） */
  --ease-ui: cubic-bezier(0.2, 0.7, 0.2, 1); /* 常规悬停反馈、下划线伸缩 */

  --dur-fast: 150ms;
  --dur-base: 240ms;
  --dur-slow: 360ms;
}
```

- **彻底清除 `transition: .2s`（审查 P1-5）**：全局禁止隐式 `transition: all`；仅允许显式声明 `transform`、`opacity`、`border-color`、`background-color`、`color`、`box-shadow`。

### 5.2 卡片 Hover 联动边框流光、轻 3D 倾角与方向性反馈 (Bento Spotlight & 3D Micro-Tilt)

1. **Bento 联动边框流光 + 表面漫射（仅精细指针设备）**：
   - 悬停时 `transform: translateY(-2px)`（`240ms var(--ease-out)`），背景由 `var(--bg-surface)` 升至 `var(--bg-surface-hover)`，边框升至 `var(--border-hover)`。
   - **微光交互保护约束**：容器级单监听器经由 `requestAnimationFrame` 节流，向同网格卡片同步 `--mouse-x / --mouse-y`，同时驱动**卡片表面柔光漫射（`::before`）**与**相邻卡片 `1px` 边缘流光（`::after` mask-composite）**。微光与倾角**仅在 `@media (hover: hover) and (pointer: fine)` 精细指针设备下启用**，伪元素强制 `pointer-events: none`。
   - **克制 3D 倾角**：轨道卡、Cosmic 轨道仪与 `/lab/` 卡片在精细指针悬停时叠加 `perspective(900px)` 下的 `rotateX / rotateY`（严格限幅 `±2.5deg`），移出后平滑弹簧回正。
2. **文章卡片专属左缘信号线（审查 P1-4）**：
   - `.post-card` 左边缘内置 `2px` 宽 `var(--accent)` 竖向指示条，常态 `transform: scaleY(0)`，`:hover` / `:focus-within` 时以 `var(--ease-out)` 展开至 `scaleY(1)`。
3. **磁性 CTA 与方向感微交互矩阵（审查 P1-4）**：
   - 核心 CTA 按钮（「浏览文章 ↓」「从这里开始 ↗」）在精细指针下提供最大偏移 `4px` 的微磁吸跟随与悬停高光斜扫（Shimmer）。
   - 外链/详情角标 `↗` 沿右上对角平移 `translate(3px, -3px)`；页内锚点 `↓` 下移 `translateY(3px)`；返回 `←` 左移 `translateX(-4px)`；回到顶部 `↑` 上移 `translateY(-3px)`；相关文章与归档列表行仅过渡背景与标题 `translateX(5px)`，严禁修改 `padding-inline`。

### 5.3 首页仪表盘开机编排与精密轨道仪（Boot Choreography & Orbital Telemetry）

- **静止外框与几何防漂移**：彻底移除整张卡片的 `card-float` 上下旋转晃动；三条同心轨道与中心核（`.signal-core`）统一 `aspect-ratio: 1` 正圆居中，使用静态定心外层 + 旋转内层（严禁 `transform: rotate()` 覆盖居中 `translate`），并移除重复的内部 `COSMIC ARCHIVE` 文案。
- **仪表盘开机编排（含防卡死兜底）**：
  - 首屏依次执行：Hero 标题逐行遮罩上浮揭示 → 轨道仪 SVG 同心环 `stroke-dashoffset` 路径绘制展开并无缝衔接差速公转（外轨 `48s` 顺时针、中轨虚线 `90s` 逆时针、内轨 `26s` 顺时针）→ Bento 卡片以轻弹性曲线 `cubic-bezier(0.22, 1.2, 0.36, 1)` 错峰弹入（错峰总延迟严格封顶 `<= 360ms`）。
  - Hero 状态编号与统计计数执行 `400ms` 轻量等宽解码/数字滚入（首屏仅触发一次）；`.pulse` 红点保持 `2.4s ease-out infinite` 径向呼吸波纹。
  - **可见性兜底铁律**：所有入场均配置无 JS 与定时器兜底，任何情况下绝不允许元素卡死在 `opacity: 0` 或被 `clip-path` 永久裁切。
- **交互式背景坐标探照灯**：首页背景 `88px` 坐标暗格叠加随指针缓慢追踪的局部探照灯高亮与极低透明度天顶星云缓慢漂移，深浅双模均严格克制对比度不干扰正文阅读。

### 5.4 通透毛玻璃导航栏与弹性滑动胶囊 (`backdrop-blur` & Elastic Pill)

- **透光甜点区校准**：高度锁定 `56px`，Dark `--bg-glass: rgba(12, 13, 16, 0.56)`、Light `--bg-glass: rgba(246, 245, 242, 0.64)`，配合 `backdrop-filter: blur(22px) saturate(185%)`（含 `-webkit-` 前缀）。
- **顶部态 vs 滚动悬浮态**：`scrollY <= 8` 时保持极轻通透；向下滚动后启用精细光学边界（Dark `1px solid rgba(255,255,255,0.10)` + 顶边 `inset 0 1px 0 rgba(255,255,255,0.06)` 高光；Light `1px solid rgba(22,23,26,0.09)` + 柔和环境投影）。移动端抽屉与毛玻璃层叠上下文隔离，展开保持不透字。
- **桌面端弹性滑动胶囊**：导航链接层内置绝对定位半透明滑动胶囊底托，随悬停弹性滑移并自适应宽度，移出后回弹至当前激活页；当前页底部保留 `1.5px` `--accent` 指示线。
- 右侧集成紧凑控制组：**双语切换（`中 / EN`）** + **深浅主题切换（`☾ / ☀`）**，在 `390px` 移动端保持单行不折行常驻可见。

### 5.5 页面过渡、主题圆形扩散与滚动显现（Circular Reveal & Scroll-Spy）

1. **零成本跨文档 View Transitions（防冲突约束）**：
   - 坚持纯 MPA 原生 `@view-transition { navigation: auto; }`，**严禁启用 Astro `<ClientRouter/>`**。
   - 顶栏固定 `view-transition-name: site-nav`；旧页面 `180ms` 微淡出，新页面 `280ms` 伴随 `8px` 上浮淡入。
   - **单页唯一性铁律**：`view-transition-name: post-<slug>` 严格保证同一 HTML 文档中至多出现一次，重复文章仅挂载在主列表卡片标题上。
2. **主题切换圆形光圈扩散（Circular Reveal）**：
   - 点击 `☾ / ☀` 时，若浏览器支持 `document.startViewTransition` 且未开启减少动态，以点击坐标 `(e.clientX, e.clientY)` 为圆心执行 `clip-path: circle(0px → maxRadius)` 全屏平滑扩散转场（同步切换 Giscus iframe 主题）；不支持的浏览器自动降级为单帧无拖影瞬切。
3. **文章页 Scroll-Spy 与克制场景反馈**：
   - `>= 1120px` 右侧 `220px` 粘性目录随滚动平滑滑动 `2px --accent` 激活指示条；仅长文文章页渲染顶部 `2px --accent` 发光尾迹阅读进度条；统计页柱状图滚入视口弹性生长；切换 `中 / EN` 主内容 `200ms` 柔和淡入。
4. **无障碍动态豁免**：`@media (prefers-reduced-motion: reduce)` 一键关闭所有 CSS 动画、过渡时长、`::view-transition-*` 及 JS 指针/解码动效。

---

## 6. 工程落地分期路线图 (Implementation Roadmap)

本规范确认后，业务代码将按以下四步安全重构，每步均通过 `npx astro check`、`npm run build` 与双端浏览器截图验收：

1. **Step 1 — 双模色彩底座与 P0 缺陷收口**：落地 `DESIGN.md` 全套 Dark/Light CSS 变量、` BaseLayout` 防闪烁主题脚本、全局 `Footer`、SVG 图表防溢出与无障碍 `color-scheme`。
2. **Step 2 — 56px 毛玻璃导航与双语排版/代码块升级**：重构 `Nav.astro`（新增深浅模式开关）、实施中英分流字距与 `1.80 / 1.72` 行高、升级双主题代码块与 `6px` 等宽标签。
3. **Step 3 — Bento 首页重构与二级页模块化**：构建 `12` 列 Observatory Bento 首页（含正圆差速运行轨道仪）、升级 `/start/` 三轨专栏、`/lab/` 工作台矩阵与 `/archive/` 高密度检索视图。
4. **Step 4 — 动效精修与全站走查**：接入指针跟随卡片微光、View Transitions 标题过渡、Scroll-Spy 文章目录与 Giscus 双主题联动，执行桌面（`1440px`）与移动（`390px`）深浅双模全页面回归验证。
