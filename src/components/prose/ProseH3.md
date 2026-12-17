---
title: ProseH3
designStatus: ai-draft
description: A subsection heading in the display face.
props:
  - name: mark
    type: boolean
    default: 'false'
    description: Shows `#3` in front of the heading. The mark is muted and is not part of the accessible name.
slots:
  - name: default
    description: The heading text.
---

ProseH3 renders a subsection heading in the display face at 28px and 400 weight, the only weight that face has. Every heading uses it, so the ladder changes size and not family. Its top margin is smaller than the section heading's. `mark` puts `#3` in front of the words.
