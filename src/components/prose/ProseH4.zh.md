---
title: ProseH4
designStatus: ai-draft
description: 用标题衬线字排的次要标题。
props:
  - name: mark
    type: boolean
    default: 'false'
    description: 在标题前面显示 `#4`。标注用弱化色，不进无障碍名称。
slots:
  - name: default
    description: 标题文字。
---

`ProseH4` 用标题衬线字渲染次要标题，字号 24px，字重 400，比正文大一截。它给章节里的一小块命名，不另开一节。上边距比 `ProseH3` 再小一点。`mark` 在文字前面标出 `#4`。
