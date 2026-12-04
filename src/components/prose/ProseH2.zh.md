---
title: ProseH2
designStatus: ai-draft
description: 用标题衬线字排的章节标题。
props: []
slots:
  - name: default
    description: 标题文字。
---

`ProseH2` 用标题衬线字渲染章节标题，字重 400，字号在 24px 到 32px 之间缩放。较大的上边距让新章节与上文断开。主章节用它，下一层用 `ProseH3`。
