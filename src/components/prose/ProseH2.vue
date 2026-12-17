<script setup lang="ts">
withDefaults(defineProps<{ mark?: boolean }>(), { mark: false })
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h2 class="ui-prose-h2">
    <span
      v-if="mark"
      class="ui-prose-h2-mark"
      aria-hidden="true"
      >#2</span
    >
    <span class="ui-prose-h2-text"><slot /></span>
  </h2>
</template>

<style scoped>
.ui-prose-h2 {
  display: flex;
  align-items: baseline;
  gap: 0.5em;
  margin: 2.5em 0 0.5em;
  font-family: var(--ui-font-display);
  font-size: 32px;
  font-weight: 400;
  letter-spacing: -0.015em;
  line-height: 1.15;
}

.ui-prose-h2-text {
  min-width: 0;
}

.ui-prose-h2-mark {
  flex: none;
  color: var(--ui-muted);
  letter-spacing: 0;
}
</style>
