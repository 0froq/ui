---
title: ProseH2
designStatus: ai-draft
description: A section heading in the display face.
props:
  - name: mark
    type: boolean
    default: 'false'
    description: Shows `#2` in front of the heading. The mark is muted and is not part of the accessible name.
slots:
  - name: default
    description: The heading text.
---

ProseH2 renders a section heading in the display face at 32px and 400 weight. The wide top margin opens the section as a break from the paragraph above. Main sections use it, and the level below uses ProseH3. `mark` puts `#2` in front of the words.
