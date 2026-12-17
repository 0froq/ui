<script setup lang="ts">
withDefaults(defineProps<{ mark?: boolean }>(), { mark: false })
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h5 class="ui-prose-h5">
    <span
      v-if="mark"
      class="ui-prose-h5-mark"
      aria-hidden="true"
      >#5</span
    >
    <slot />
  </h5>
</template>

<style scoped>
.ui-prose-h5 {
  position: relative;
  margin: 1.5em 0 0.5em;
  font-family: var(--ui-font-display);
  font-size: 20px;
  font-weight: 400;
  line-height: 1.4;
}

.ui-prose-h5-mark {
  position: absolute;
  inset-block-start: 0;
  inset-inline-end: calc(100% + 0.5em);
  color: var(--ui-muted);
}
</style>
