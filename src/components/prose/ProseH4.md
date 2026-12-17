---
title: ProseH4
designStatus: ai-draft
description: A minor heading in the display face.
props:
  - name: mark
    type: boolean
    default: 'false'
    description: Shows `#4` in front of the heading. The mark is muted and is not part of the accessible name.
slots:
  - name: default
    description: The heading text.
---

ProseH4 renders a minor heading in the display face at 24px and 400 weight, well above the body. It labels a part of a section without opening a new one. Its top margin is smaller than ProseH3's. `mark` puts `#4` in front of the words.
