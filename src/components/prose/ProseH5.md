---
title: ProseH5
designStatus: ai-draft
description: A small heading in the display face.
props:
  - name: mark
    type: boolean
    default: 'false'
    description: Shows `#5` in front of the heading. The mark is muted and is not part of the accessible name.
slots:
  - name: default
    description: The heading text.
---

ProseH5 renders a heading in the display face at 20px and 400 weight, in the same ink as the other headings, on a 1.4 line height. ProseH6 is one step smaller and the same color. Both stay above the 16px body. `mark` puts `#5` in front of the words.
