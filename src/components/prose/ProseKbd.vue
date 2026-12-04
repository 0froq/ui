<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <kbd class="ui-prose-kbd"><slot /></kbd>
</template>

<style scoped>
.ui-prose-kbd {
  padding: 1px 5px;
  border: 1px solid var(--ui-line);
  border-radius: var(--ui-radius);
  background: var(--ui-faint);
  color: var(--ui-fg);
  font-family: var(--ui-font-meta);
  font-size: 11px;
}
</style>
