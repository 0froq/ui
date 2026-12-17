---
title: ProseH2
designStatus: ai-draft
description: 用标题衬线字排的章节标题。
props:
  - name: mark
    type: boolean
    default: 'false'
    description: 在标题前面显示 `#2`。标注用弱化色，不进无障碍名称。
slots:
  - name: default
    description: 标题文字。
---

`ProseH2` 用标题衬线字渲染章节标题，字号 32px，字重 400。较大的上边距让新章节与上文断开。主章节用它，下一层用 `ProseH3`。`mark` 在文字前面标出 `#2`。
