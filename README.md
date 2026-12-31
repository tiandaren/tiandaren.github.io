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

## 侧边批注与边栏插图（Sidenotes）

在段落下方直接用 `> ` 即可（宽屏自动浮到正文右侧留白区，手机端原地显示为轻量引用块），**支持文字与插图**，侧边栏图片点击可灯箱放大（图片放 `public/images/` 目录即可）：

```markdown
这是一段正文。

> 这里是一句侧边批注。

> ![图注说明](/images/demo.png)
> 也可以在图片下面配一句说明。
```

同时继续兼容标准 Markdown 脚注语法 `[^1]`。

## 本地预览

```bash
npm install
npm run dev
```
