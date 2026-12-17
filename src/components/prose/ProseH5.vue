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
    <span class="ui-prose-h5-text"><slot /></span>
  </h5>
</template>

<style scoped>
.ui-prose-h5 {
  display: flex;
  align-items: baseline;
  gap: 0.5em;
  margin: 1.5em 0 0.5em;
  font-family: var(--ui-font-display);
  font-size: 20px;
  font-weight: 400;
  line-height: 1.4;
}

.ui-prose-h5-text {
  min-width: 0;
}

.ui-prose-h5-mark {
  flex: none;
  color: var(--ui-muted);
}
</style>
