<script setup lang="ts" generic="T extends string">
import type { ChoiceOption } from '../../vue'
import { nextTick, onBeforeUnmount, onMounted, reactive, ref, useId, watch } from 'vue'
import { looseEllipse, prefersReducedMotion, toPath } from '../../core'
import { useChoice } from '../../vue'

interface Rule {
  left: number
  top: number
  width: number
}

const props = withDefaults(
  defineProps<{
    options: ChoiceOption<T>[]
    label?: string
    disabled?: boolean
    /** `rule` slides an accent line under the word, `circle` draws a ring around it,
     *  `framed` paints the button surface. */
    flavor?: 'rule' | 'circle' | 'framed'
    orientation?: 'horizontal' | 'vertical'
    /** Submits the chosen value through a hidden input. Not a native radio. */
    name?: string
  }>(),
  { flavor: 'rule', orientation: 'horizontal', disabled: false },
)
defineSlots<{ option?: (scope: { option: ChoiceOption<T>; active: boolean }) => unknown }>()
const model = defineModel<T>({ required: true })

const labelId = useId()
const { values, signature, isDisabled, tabindex, onKeydown } = useChoice(
  () => props.options,
  model,
  () => props.disabled,
)

const words: HTMLElement[] = []
const optionsRow = ref<HTMLElement>()
const mark = ref<HTMLElement>()
const rest = reactive({ x: 0, y: 0, w: 0 })
const box = reactive({ x: 0, y: 0, w: 0, h: 0 })
const placed = ref(false)
const drawn = ref(0)
let motion: Animation | undefined
let disposed = false

const ring = toPath(looseEllipse(50, 20, 47, 17))

function wordOf(value: T): HTMLElement | undefined {
  return (
    words[values.value.indexOf(value)]?.querySelector<HTMLElement>('.ui-choice-word-text') ??
    undefined
  )
}

/* Measure the span inside the button, relative to the options row, so the rule hugs the word
   rather than the taller padded button. */
function measure(word: HTMLElement, left?: number, width?: number): Rule {
  const row = optionsRow.value?.getBoundingClientRect()
  const rect = word.getBoundingClientRect()
  return {
    left: left ?? rect.left - (row?.left ?? 0),
    top: rect.bottom - (row?.top ?? 0) + 3,
    width: width ?? rect.width,
  }
}

function current(el: HTMLElement): Rule {
  const style = getComputedStyle(el)
  return {
    left: el.offsetLeft,
    top: el.offsetTop,
    width: Number.parseFloat(style.width) || el.offsetWidth,
  }
}

function frame(rule: Rule, offset: number, easing: string): Keyframe {
  return { left: `${rule.left}px`, top: `${rule.top}px`, width: `${rule.width}px`, offset, easing }
}

function settle(): void {
  const word = wordOf(model.value)
  if (!word) {
    placed.value = false
    return
  }
  const rule = measure(word)
  rest.x = rule.left
  rest.y = rule.top
  rest.w = rule.width
  placed.value = true
}

function place(): void {
  const word = words[values.value.indexOf(model.value)]
  if (!word) {
    placed.value = false
    return
  }
  box.x = word.offsetLeft - 14
  box.y = word.offsetTop - 9
  box.w = word.offsetWidth + 28
  box.h = word.offsetHeight + 18
  placed.value = true
}

function travel(from: T, to: T): void {
  const el = mark.value
  const a = wordOf(from)
  const b = wordOf(to)
  if (!el || !a || !b) {
    settle()
    return
  }
  const start = motion?.playState === 'running' ? current(el) : measure(a)
  motion?.cancel()
  settle()
  if (prefersReducedMotion()) return
  const left = Math.min(measure(a).left, measure(b).left)
  const right = Math.max(measure(a).left + measure(a).width, measure(b).left + measure(b).width)
  motion = el.animate(
    [
      frame(start, 0, 'cubic-bezier(0.5, 0, 0.75, 0)'),
      frame(measure(b, left, right - left), 0.46, 'cubic-bezier(0.16, 1, 0.3, 1)'),
      frame(measure(b), 1, 'cubic-bezier(0.7, 0, 0.84, 0)'),
    ],
    { duration: 640 },
  )
}

function follow(): void {
  if (props.flavor === 'circle') place()
  else if (props.flavor === 'rule') settle()
}

function choose(next: T): void {
  if (isDisabled(next) || next === model.value) return
  const from = model.value
  model.value = next
  if (props.flavor === 'rule') nextTick(() => travel(from, next))
  else if (props.flavor === 'circle') drawn.value++
}

function onResize(): void {
  motion?.cancel()
  follow()
}

watch(model, () => nextTick(follow))
watch(signature, () => nextTick(onResize))

onMounted(async () => {
  follow()
  addEventListener('resize', onResize)
  await document.fonts?.ready
  if (disposed) return
  follow()
})

onBeforeUnmount(() => {
  disposed = true
  motion?.cancel()
  removeEventListener('resize', onResize)
})
</script>

<template>
  <div
    class="ui-choice"
    :class="[`is-${flavor}`, { 'is-vertical': orientation === 'vertical' }]"
  >
    <span
      v-if="label"
      :id="labelId"
      class="ui-choice-label"
      >{{ label }}</span
    >
    <input
      v-if="name"
      type="hidden"
      :name="name"
      :value="model"
    />
    <div
      ref="optionsRow"
      class="ui-choice-options"
      role="radiogroup"
      :aria-disabled="disabled || undefined"
      :aria-labelledby="label ? labelId : undefined"
    >
      <button
        v-for="(option, index) in options"
        :key="option.value"
        :ref="
          el => {
            if (el) words[index] = el as HTMLElement
          }
        "
        type="button"
        role="radio"
        class="ui-choice-word"
        :class="{ 'is-active': model === option.value }"
        :aria-checked="model === option.value"
        :disabled="isDisabled(option.value)"
        :tabindex="tabindex(option.value)"
        @click="choose(option.value)"
        @keydown="onKeydown($event, choose, option.value)"
      >
        <span class="ui-choice-word-text">
          <slot
            name="option"
            :option="option"
            :active="model === option.value"
          >
            {{ option.label }}
          </slot>
        </span>
      </button>
      <span
        v-show="flavor === 'rule' && placed"
        ref="mark"
        class="ui-choice-mark"
        :style="{ left: `${rest.x}px`, top: `${rest.y}px`, width: `${rest.w}px` }"
        aria-hidden="true"
      />
      <svg
        v-show="flavor === 'circle' && placed"
        :key="drawn"
        class="ui-choice-ring"
        :class="{ 'is-drawn': drawn > 0 }"
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        :style="{
          left: `${box.x}px`,
          top: `${box.y}px`,
          width: `${box.w}px`,
          height: `${box.h}px`,
        }"
        aria-hidden="true"
      >
        <path
          :d="ring"
          pathLength="1"
        />
      </svg>
    </div>
  </div>
</template>

<style scoped>
/* One single-choice group, three marks. `rule` underlines the word, `circle` draws a ring
   around it, `framed` wears the button surface. */
.ui-choice {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 32px;
  align-items: baseline;
}

.ui-choice.is-framed {
  display: grid;
  gap: 8px;
  justify-items: start;
}

.ui-choice-label {
  color: var(--ui-muted);
  font-family: var(--ui-font-meta);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.ui-choice-options {
  position: relative;
  display: flex;
  flex-wrap: wrap;
}

.is-vertical .ui-choice-options {
  flex-direction: column;
  align-items: flex-start;
}

.is-framed.is-vertical .ui-choice-options {
  align-items: stretch;
}

.ui-choice-word {
  border: 0;
  background: none;
  color: var(--ui-muted);
  cursor: pointer;
  font: inherit;
  white-space: nowrap;
  transition:
    color var(--ui-dur) var(--ui-ease),
    border-color var(--ui-dur) var(--ui-ease),
    background-color var(--ui-dur) var(--ui-ease);
}

.ui-choice-word:disabled {
  color: var(--ui-muted);
  cursor: not-allowed;
}

/* The rule hugs the word and slides to the next one. */
.is-rule .ui-choice-options {
  gap: 4px;
  font-family: var(--ui-font-meta);
  font-size: 11px;
  line-height: 1.4;
}

.is-rule .ui-choice-word {
  position: relative;
  min-height: 36px;
  padding: 4px 8px;
}

.is-rule .ui-choice-word:hover,
.is-rule .ui-choice-word.is-active {
  color: var(--ui-fg);
}

.is-rule .ui-choice-word:focus-visible {
  outline: 1px solid var(--ui-accent);
  outline-offset: -2px;
}

.ui-choice-mark {
  position: absolute;
  height: 1px;
  background: var(--ui-accent);
  pointer-events: none;
}

/* The pen circles the chosen word. */
.is-circle .ui-choice-options {
  gap: 14px 36px;
  padding: 0 6px;
  font-family: var(--ui-font-meta);
  font-size: 11px;
}

.is-circle .ui-choice-word {
  padding: 0;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.is-circle .ui-choice-word:hover,
.is-circle .ui-choice-word:focus-visible,
.is-circle .ui-choice-word.is-active {
  color: var(--ui-fg);
}

.is-circle .ui-choice-word:focus-visible {
  outline: 1px solid var(--ui-accent);
  outline-offset: 3px;
}

.ui-choice-ring {
  position: absolute;
  overflow: visible;
  pointer-events: none;
}

.ui-choice-ring :deep(path) {
  fill: none;
  stroke: var(--ui-fg);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
}

.ui-choice-ring.is-drawn :deep(path) {
  animation: ui-choice-draw 0.8s var(--ui-ease) both;
}

/* The button surface: a hairline frame, the wash fill when chosen. */
.is-framed .ui-choice-options {
  gap: 0.5em;
  font-family: var(--ui-font-text);
}

.is-framed .ui-choice-word {
  padding: 0.25em 0.75em;
  border: 1px solid var(--ui-line);
  border-radius: var(--ui-radius);
  line-height: 1.4;
}

.is-framed .ui-choice-word:hover:not(:disabled):not(.is-active) {
  border-color: var(--ui-muted);
  color: var(--ui-fg);
}

.is-framed .ui-choice-word.is-active {
  border-color: var(--ui-fg);
  background: var(--ui-wash);
  color: var(--ui-fg);
}

.is-framed .ui-choice-word.is-active:hover:not(:disabled) {
  background: color-mix(in srgb, var(--ui-fg) 10%, transparent);
}

.is-framed .ui-choice-word:focus-visible {
  outline: 1px solid var(--ui-accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-choice-word {
    transition: none;
  }

  .ui-choice-ring.is-drawn :deep(path) {
    animation: none;
  }
}

@keyframes ui-choice-draw {
  from {
    stroke-dashoffset: 1;
  }
}
</style>
