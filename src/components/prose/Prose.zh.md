---
title: Prose
designStatus: ai-draft
description: 长文阅读的外层容器，定义字号、颜色和块级节奏。
props: []
slots:
  - name: default
    description: 长文内容。第一个和最后一个块去掉外侧边距。
---

`Prose` 包住整篇长文。它把正文字体设为 16px、行高 1.7，使用前景色，并掌管块级节奏，第一个块去掉上边距，最后一个块去掉下边距。把元素组件放进来，或者只替换页面需要的几个元素、其余交给页面。库里不给它加 `ui` 类，作用域由使用方提供。
