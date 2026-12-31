# 马车与远处的火车

个人博客，基于 [Astro](https://astro.build/) 构建，通过 GitHub Actions 自动部署至 GitHub Pages。

## 写作方式

在 `src/content/posts/` 目录下新建 `.md` 文件即可，文件名即为文章 URL slug（例如 `my-post.md` 对应 `/posts/my-post/`）：

```markdown
---
title: 文章标题
date: 2026-12-31 12:00:00 +0800
categories: [AI工程, 架构与方法论]
tags: [AI, Agent]
toc: true
---

正文内容……
```

## 本地预览

```bash
npm install
npm run dev
```
