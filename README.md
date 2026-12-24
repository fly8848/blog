# blog

Hands-on FDE (Forward Deployed Engineer) practice notes by [fly8848](https://github.com/fly8848), published as a portfolio at <https://fly8848.github.io/blog/>. Markdown in, static site out, deployed by GitHub Actions to GitHub Pages.

中文说明见 [README.zh-CN.md](./README.zh-CN.md)。

## Why this blog

Most portfolio pages list skills and claims. This blog records what was actually tried, what failed, and what changed afterwards, so one-off experience becomes searchable, reusable material.

Every post automatically renders a standard practice disclosure under its title: conclusions come from the author's own projects and mistakes; drafts use voice input plus AI editing; facts, code, and judgments are reviewed by the author.

## Install and write a post

Requires Node.js 24.

```sh
git clone https://github.com/fly8848/blog.git
cd blog
npm install
npm run dev
```

Add a post at `src/content/blog/<slug>/index.md` with frontmatter:

```yaml
---
title: "Post title"
description: "One-line summary"
date: 2026-12-24
tags: ["fde"]
draft: false
---
```

Set `draft: true` to keep an outline out of the build. The collection may be empty; the site builds and renders with zero published posts. The disclosure banner is rendered by `src/components/AiDisclosure.astro` from the post layout; do not paste it into each post.

Build locally with `npm run build`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: install, build, upload the Pages artifact, and deploy to GitHub Pages at <https://fly8848.github.io/blog/>. Repository Pages must be configured to use GitHub Actions as the source.

The site is configured with `site: "https://fly8848.github.io"` and `base: "/blog/"`, and internal links go through `src/lib/url.ts`. A custom domain is not configured; to add one later, update `site` and `base` in `astro.config.mjs`, add the domain in GitHub Pages settings, and follow GitHub's DNS and HTTPS instructions.

## Boundaries

- This is a personal practice notebook, not official documentation or a tutorial collection.
- No comments, analytics, or third-party embeds are enabled by default. Giscus can be turned on with `PUBLIC_GISCUS_*` environment variables.
- Anything marked `draft: true` is excluded from pages, tags, RSS, and search.
- No fabricated metrics or case studies; examples only describe work actually done.

## License

MIT. See [LICENSE](./LICENSE). The theme is based on [Astro Micro](https://github.com/trevortylerlee/astro-micro) by Trevor Lee (MIT), whose copyright notice is kept in the license file.
