<script setup lang="ts" generic="T extends string">
import type { ChoiceOption } from '../../vue'
import { RadioGroupItem, RadioGroupRoot } from 'reka-ui'
import { useId } from 'vue'
import { useControlAttrs } from '../../vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    label: string
    options: ChoiceOption<T>[]
    orientation?: 'horizontal' | 'vertical'
    dir?: 'ltr' | 'rtl'
    loop?: boolean
    disabled?: boolean
    name?: string
  }>(),
  { orientation: 'horizontal', loop: true, disabled: false },
)
defineSlots<{ option?: (scope: { option: ChoiceOption<T>; active: boolean }) => unknown }>()
const model = defineModel<T>()
const id = useId()
const { wrapperAttrs, controlAttrs } = useControlAttrs()

function active(option: ChoiceOption<T>): boolean {
  return model.value === option.value
}
</script>

<template>
  <div
    v-bind="wrapperAttrs()"
    class="ui-segmented-control-field"
  >
    <span
      :id="id"
      class="ui-field-label"
      >{{ label }}</span
    >
    <RadioGroupRoot
      v-bind="controlAttrs()"
      v-model="model"
      class="ui-segmented-control"
      :aria-labelledby="id"
      :orientation="orientation"
      :dir="dir"
      :loop="loop"
      :disabled="disabled"
      :name="name"
    >
      <RadioGroupItem
        v-for="option in options"
        :key="option.value"
        class="ui-segmented-control-item"
        :value="option.value"
        :disabled="option.disabled"
      >
        <slot
          name="option"
          :option="option"
          :active="active(option)"
        >
          {{ option.label }}
        </slot>
      </RadioGroupItem>
    </RadioGroupRoot>
  </div>
</template>

<style scoped>
.ui-segmented-control-field {
  display: grid;
  justify-items: start;
  gap: 8px;
}

/* Items wear the same frame as the buttons. The group is only a row, no second box. */
.ui-segmented-control {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.5em;
  font-family: var(--ui-font-text);
}

.ui-segmented-control[data-orientation='vertical'] {
  flex-direction: column;
  align-items: stretch;
}

.ui-segmented-control-item {
  padding: 0.25em 0.75em;
  border: 1px solid var(--ui-line);
  border-radius: var(--ui-radius);
  background: none;
  color: var(--ui-muted);
  font: inherit;
  font-weight: normal;
  line-height: 1.4;
  cursor: pointer;
  transition:
    color var(--ui-dur) var(--ui-ease),
    border-color var(--ui-dur) var(--ui-ease),
    background-color var(--ui-dur) var(--ui-ease);
}

.ui-segmented-control-item[data-state='checked'] {
  border-color: var(--ui-fg);
  background: var(--ui-wash);
  color: var(--ui-fg);
}

.ui-segmented-control-item:hover:not(:disabled):not([data-state='checked']) {
  border-color: var(--ui-muted);
  color: var(--ui-fg);
}

.ui-segmented-control-item[data-state='checked']:hover:not(:disabled) {
  background: color-mix(in srgb, var(--ui-fg) 10%, transparent);
}

.ui-segmented-control-item:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.ui-segmented-control-item:focus-visible {
  outline: 1px solid var(--ui-accent);
  outline-offset: 1px;
}

.ui-field-label {
  color: var(--ui-muted);
  font-family: var(--ui-font-meta);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

@media (prefers-reduced-motion: reduce) {
  .ui-segmented-control-item {
    transition: none;
  }
}
</style>
