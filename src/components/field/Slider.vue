<script setup lang="ts">
import { computed } from 'vue'
import { useControlAttrs } from '../../vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    label: string
    min?: number
    max?: number
    step?: number | 'any'
  }>(),
  { min: 0, max: 100, step: 1 },
)
const model = defineModel<number>({ default: 50 })
const { wrapperAttrs, controlAttrs } = useControlAttrs()
const minimum = computed(() => (Number.isFinite(props.min) ? props.min : 0))
const maximum = computed(() =>
  Number.isFinite(props.max) ? Math.max(minimum.value, props.max) : Math.max(minimum.value, 100),
)
const increment = computed(() =>
  props.step === 'any' ? 'any' : Number.isFinite(props.step) && props.step > 0 ? props.step : 1,
)
const value = computed(() =>
  Number.isFinite(model.value)
    ? Math.min(maximum.value, Math.max(minimum.value, model.value))
    : minimum.value / 2 + maximum.value / 2,
)
function update(event: Event): void {
  const next = (event.currentTarget as HTMLInputElement).valueAsNumber
  if (Number.isFinite(next)) model.value = next
}
</script>

<template>
  <label
    v-bind="wrapperAttrs()"
    class="ui-field"
  >
    <span class="ui-field-label">{{ label }}</span>
    <input
      v-bind="controlAttrs()"
      class="ui-slider-control"
      type="range"
      :value="value"
      :min="minimum"
      :max="maximum"
      :step="increment"
      @input="update"
    />
  </label>
</template>

<style scoped>
/* A hairline track with the library's capsule as the thumb, so the control reads in the
   same voice as the accent marks elsewhere. */
.ui-slider-control {
  box-sizing: border-box;
  width: 100%;
  height: 24px;
  margin: 0;
  appearance: none;
  background: transparent;
  cursor: pointer;
}

.ui-slider-control::-webkit-slider-runnable-track {
  height: 1px;
  background: var(--ui-line);
}

.ui-slider-control::-moz-range-track {
  height: 1px;
  background: var(--ui-line);
}

.ui-slider-control::-webkit-slider-thumb {
  width: 3px;
  height: 14px;
  margin-block-start: -7px;
  border: 0;
  border-radius: 1px;
  appearance: none;
  background: var(--ui-accent);
}

.ui-slider-control::-moz-range-thumb {
  width: 3px;
  height: 14px;
  border: 0;
  border-radius: 1px;
  background: var(--ui-accent);
}

.ui-slider-control:focus-visible {
  outline: 1px solid var(--ui-accent);
  outline-offset: 4px;
}

.ui-slider-control:disabled {
  color: var(--ui-muted);
  cursor: not-allowed;
}

.ui-field {
  display: grid;
  gap: 8px;
  max-width: 20rem;
}

.ui-field-label {
  color: var(--ui-muted);
  font-family: var(--ui-font-meta);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
</style>
