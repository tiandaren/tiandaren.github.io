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

## 侧边批注（Sidenotes）

在文章中直接使用标准 Markdown 脚注语法即可，宽屏自动渲染为右侧边栏批注，手机端自动退回文末脚注：

```markdown
这里是一段正文[^1]。

[^1]: 这里是右侧边栏批注内容。
```

## 本地预览

```bash
npm install
npm run dev
```
