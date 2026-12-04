---
title: ProsePre
designStatus: ai-draft
description: A source block on the mono face that scrolls sideways.
props: []
slots:
  - name: default
    description: The source. Plain text is enough.
---

ProsePre renders a preformatted block in the meta face at 13.5px on a 1.6 line height, inside a hairline frame on the page background. Long lines scroll sideways instead of wrapping, which keeps indentation intact. Put the source in as plain text, since ProseCode carries a frame of its own.
