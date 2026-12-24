# blog

[fly8848](https://github.com/fly8848) 的 FDE（Forward Deployed Engineer）实践笔记与求职作品集，发布在 <https://fly8848.github.io/blog/>。Markdown 写作，Astro 构建，GitHub Actions 部署到 GitHub Pages。

English version: [README.md](./README.md).

## 为什么做

作品集页面通常只列技能和结论。这个博客记录真实做过的选择、踩过的坑和之后的调整，让一次性的经验变成可检索、可复用的材料。

每篇文章标题下都会自动渲染统一的实践说明：结论来自本人实际项目与踩坑；成稿使用语音输入 + AI 整理润色；事实、代码与判断均由本人复核。

## 安装与写文章

需要 Node.js 24。

```sh
git clone https://github.com/fly8848/blog.git
cd blog
npm install
npm run dev
```

在 `src/content/blog/<slug>/index.md` 新建文章，frontmatter 如下：

```yaml
---
title: "文章标题"
description: "一句话摘要"
date: 2026-12-24
tags: ["fde"]
draft: false
---
```

`draft: true` 表示草稿，不会进入构建产物。文章集合可以为空，没有已发布文章时站点仍可正常构建与展示。实践说明由文章布局里的 `src/components/AiDisclosure.astro` 统一渲染，不需要在每篇文章里手写。

本地构建运行 `npm run build`。

## 部署

推送到 `main` 会触发 `.github/workflows/deploy.yml`：安装依赖、构建、上传 Pages 产物并部署到 GitHub Pages，地址为 <https://fly8848.github.io/blog/>。仓库的 Pages 构建来源需设为 GitHub Actions。

站点配置使用 `site: "https://fly8848.github.io"` 与 `base: "/blog/"`，站内链接统一经过 `src/lib/url.ts` 处理。当前未配置自定义域名；以后需要时，修改 `astro.config.mjs` 里的 `site` 与 `base`，在 GitHub Pages 设置里添加域名，并按 GitHub 的 DNS 与 HTTPS 指引操作。

## 边界

- 这是个人实践笔记，不是官方文档或教程合集。
- 默认不启用评论、统计或第三方嵌入；如需评论，可通过 `PUBLIC_GISCUS_*` 环境变量开启 Giscus。
- 标记 `draft: true` 的内容不进入页面、标签、RSS 与搜索。
- 不编造数据、指标或案例，示例只描述实际做过的事。

## License

MIT，见 [LICENSE](./LICENSE)。主题基于 Trevor Lee 的 [Astro Micro](https://github.com/trevortylerlee/astro-micro)（MIT），其版权声明保留在许可证文件中。
