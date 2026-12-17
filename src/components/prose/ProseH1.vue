<script setup lang="ts">
withDefaults(defineProps<{ mark?: boolean }>(), { mark: false })
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h1 class="ui-prose-h1">
    <span
      v-if="mark"
      class="ui-prose-h1-mark"
      aria-hidden="true"
      >#1</span
    >
    <span class="ui-prose-h1-text"><slot /></span>
  </h1>
</template>

<style scoped>
.ui-prose-h1 {
  display: flex;
  align-items: baseline;
  gap: 0.5em;
  margin: 0 0 0.5em;
  font-family: var(--ui-font-display);
  font-size: 40px;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.ui-prose-h1-text {
  min-width: 0;
}

.ui-prose-h1-mark {
  flex: none;
  color: var(--ui-muted);
  letter-spacing: 0;
}
</style>
