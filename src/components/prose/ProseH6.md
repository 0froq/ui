---
title: ProseH6
designStatus: ai-draft
description: The last heading in the display face.
props:
  - name: mark
    type: boolean
    default: 'false'
    description: Shows `#6` in front of the heading. The mark is muted and is not part of the accessible name.
slots:
  - name: default
    description: The heading text.
---

ProseH6 is the last heading, in the display face at 18px and 400 weight, in the same ink as the other headings. It stays above the 16px body. `mark` puts `#6` in front of the words.
