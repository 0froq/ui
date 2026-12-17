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
    <span class="ui-prose-h3-text"><slot /></span>
  </h3>
</template>

<style scoped>
.ui-prose-h3 {
  display: flex;
  align-items: baseline;
  gap: 0.5em;
  margin: 2em 0 0.5em;
  font-family: var(--ui-font-display);
  font-size: 28px;
  font-weight: 400;
  line-height: 1.3;
}

.ui-prose-h3-text {
  min-width: 0;
}

.ui-prose-h3-mark {
  flex: none;
  color: var(--ui-muted);
}
</style>
