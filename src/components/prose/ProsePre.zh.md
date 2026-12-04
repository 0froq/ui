---
title: ProsePre
designStatus: ai-draft
description: 等宽字体的源码块，过长时横向滚动。
props: []
slots:
  - name: default
    description: 源码。纯文本即可。
---

`ProsePre` 用等宽字体渲染 `<pre>`，字号 13.5px，行高 1.6，外面一圈细线，底色是页面背景。过长的行横向滚动而不换行，缩进得以保留。源码按纯文本放进去即可，`ProseCode` 自带边框，套进来会多一层。
