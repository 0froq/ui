---
title: SegmentedControl
designStatus: ai-draft
description: One value out of a short, visible set, drawn as a row of framed buttons.
model:
  type: T
  default: undefined
  description: The selected value, or undefined when nothing is selected yet.
props:
  - name: label
    type: string
    required: true
    description: Visible label used to name the group.
  - name: options
    type: ChoiceOption<T>[]
    required: true
    description: Options with unique values, labels, and an optional disabled state.
  - name: orientation
    type: "'horizontal' | 'vertical'"
    default: horizontal
    description: Group orientation used for arrow-key movement.
  - name: dir
    type: "'ltr' | 'rtl'"
    description: Reading and keyboard direction; defaults to the Reka UI direction context, then ltr.
  - name: loop
    type: boolean
    default: 'true'
    description: Loop arrow-key movement from the last enabled item to the first, and back.
  - name: disabled
    type: boolean
    default: 'false'
    description: Disable the entire group.
  - name: name
    type: string
    description: Form field name, for when the control submits with a form.
slots:
  - name: option
    description: Receives option and active to replace its label; do not add interactive descendants.
---

SegmentedControl picks one value from a short set and shows every option at once. The skin is the button surface, so it sits next to `Button` without looking like a different family, but the semantics are a radio group, not a bank of switches.

The model is a single value. Nothing selected is `undefined`, which keeps a two-value control from having to invent an empty string. A narrow TypeScript model must include the empty member if you use one, for example `ref<'' | 'left' | 'right'>('left')`.

The group has `role="radiogroup"` and is named by its visible label. Each option is a `button` with `role="radio"` and `aria-checked`, so a screen reader announces it as one of a set rather than as a pressed toggle. Arrow keys follow `orientation`, Home and End jump to the first and last enabled item, and `loop` controls wrapping. Space selects the focused item. The `option` slot replaces only the button label, so its content must not contain interactive descendants.

`Pick` is the same idea as a word list: several values at once, wrapped inline, with a leading mark instead of a frame. For a native radio set with a fieldset and form validation use `RadioGroup`. For several values at once use `Pick` or `Checkbox`. For a single on/off state use `Toggle`, `ToggleButton`, or `ToggleIconButton`.

`class` and `style` are applied to the outer field wrapper. Other undeclared attributes are applied to the Reka group root, not to individual option buttons.

## Usage

```vue
<script setup lang="ts">
import { SegmentedControl } from '@froq/ui'
import { ref } from 'vue'
import '@froq/ui/tokens.css'

const sort = ref<'' | 'name' | 'date'>('name')
const sortOptions = [
  { value: 'name', label: 'Name' },
  { value: 'date', label: 'Date' },
]
</script>

<template>
  <div class="ui">
    <SegmentedControl
      v-model="sort"
      label="Sort by"
      :options="sortOptions"
    />
  </div>
</template>
```
