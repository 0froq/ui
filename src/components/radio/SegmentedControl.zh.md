---
title: SegmentedControl
designStatus: ai-draft
description: 从一小撮可见选项里选一个，画成一排细线按钮。
model:
  type: T
  default: undefined
  description: 当前选中值，未选时为 undefined。
props:
  - name: label
    type: string
    required: true
    description: 可见标签，用作这组的无障碍名称。
  - name: options
    type: ChoiceOption<T>[]
    required: true
    description: 选项，value 唯一，可选带 disabled。
  - name: orientation
    type: "'horizontal' | 'vertical'"
    default: horizontal
    description: 排列方向，决定方向键怎么移动。
  - name: dir
    type: "'ltr' | 'rtl'"
    description: 阅读与键盘方向，缺省沿用 Reka UI 的方向上下文，再缺省是 ltr。
  - name: loop
    type: boolean
    default: 'true'
    description: 方向键到头后是否绕回另一端。
  - name: disabled
    type: boolean
    default: 'false'
    description: 禁用整组。
  - name: name
    type: string
    description: 表单字段名，跟随表单提交时使用。
slots:
  - name: option
    description: 收到 option 与 active，可替换选项文字；不要放可交互元素。
---

SegmentedControl 从一组很短的选项里选一个，并且把选项全部摊开。皮肤就是按钮的表面，所以和 `Button` 摆在一起不会像另一族组件；语义上它是单选组，不是一排开关。

模型是单个值。什么都没选是 `undefined`，这样两个值的控件不必硬造一个空字符串。如果用了空字符串，TypeScript 的联合类型要把空成员写进去，例如 `ref<'' | 'left' | 'right'>('left')`。

这组渲染为 `role="radiogroup"`，用可见标签命名。每个选项是 `button` 加 `role="radio"` 与 `aria-checked`，读屏听到的是「一组里选一个」，不是「按下的开关」。方向键按 `orientation` 移动，Home 与 End 跳到首尾启用项，`loop` 控制是否绕回。空格选中当前焦点项。`option` 插槽只替换按钮文字，不要放可交互元素。

`Pick` 是同一件事的词表版：同时选多个、行内换行、用前缘标记代替框。需要 fieldset 加原生单选与表单校验时用 `RadioGroup`。需要同时选多个值时用 `Pick` 或 `Checkbox`。只需要一个开或关的状态时用 `Toggle`、`ToggleButton` 或 `ToggleIconButton`。

`class` 与 `style` 落在外层字段包装上，其余未声明属性落在 Reka 的组根上，不落到单个选项。

## 用法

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
