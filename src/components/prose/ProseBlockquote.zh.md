---
title: ProseBlockquote
designStatus: ai-draft
description: 用一条细线和弱化颜色分出的引用段落。
props: []
slots:
  - name: default
    description: 被引用的内容。
---

`ProseBlockquote` 渲染 `<blockquote>`，在行首方向画一条细线，文字用弱化颜色，所以引用段往后退一步，又不用加一个框。外边距与周围正文的块节奏一致。没有 props。
