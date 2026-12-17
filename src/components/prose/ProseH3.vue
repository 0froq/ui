<script setup lang="ts">
withDefaults(defineProps<{ mark?: boolean }>(), { mark: false })
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h3 class="ui-prose-h3">
    <span
      v-if="mark"
      class="ui-prose-h3-mark"
      aria-hidden="true"
      >#3</span
    >
    <slot />
  </h3>
</template>

<style scoped>
.ui-prose-h3 {
  position: relative;
  margin: 2em 0 0.5em;
  font-family: var(--ui-font-display);
  font-size: 28px;
  font-weight: 400;
  line-height: 1.3;
}

.ui-prose-h3-mark {
  position: absolute;
  inset-block-start: 0;
  inset-inline-end: calc(100% + 0.5em);
  color: var(--ui-muted);
}
</style>
