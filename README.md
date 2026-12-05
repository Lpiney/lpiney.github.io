# Bruce Log

记录机器人、独立游戏，以及那些值得反复思考的技术。中英双语，持续更新。

## 写什么

三条长期轨道：

- **宇宙档案** — 航天、工程系统，以及人类如何把边界变成可解的问题
- **科技 / 思考实验** — 工具、系统，以及人和工具更诚实的协作方式
- **次元档案** — 动画、漫画、小说与游戏留下的记录

## 怎么搭的

- Astro 静态站点，GitHub Actions 构建后发布到 GitHub Pages
- 评论区基于 GitHub Discussions（Giscus）
- 英文展示字体自托管 Instrument Serif；中文界面与正文采用系统字体栈，首屏轻量加载

## 本地运行

```sh
npm install    # 安装依赖
npm run dev    # 启动本地预览
npm run build  # 生产构建
```

开发细节（目录结构、内容约定、评论与字体配置、部署）见 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)。
