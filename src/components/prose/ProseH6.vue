<script setup lang="ts">
withDefaults(defineProps<{ mark?: boolean }>(), { mark: false })
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h6 class="ui-prose-h6">
    <span
      v-if="mark"
      class="ui-prose-h6-mark"
      aria-hidden="true"
      >#6</span
    >
    <span class="ui-prose-h6-text"><slot /></span>
  </h6>
</template>

<style scoped>
.ui-prose-h6 {
  display: flex;
  align-items: baseline;
  gap: 0.5em;
  margin: 1.5em 0 0.5em;
  font-family: var(--ui-font-display);
  font-size: 18px;
  font-weight: 400;
  line-height: 1.4;
}

.ui-prose-h6-text {
  min-width: 0;
}

.ui-prose-h6-mark {
  flex: none;
  color: var(--ui-muted);
}
</style>
