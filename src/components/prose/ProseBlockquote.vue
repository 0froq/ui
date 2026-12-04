<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <blockquote class="ui-prose-blockquote"><slot /></blockquote>
</template>

<style scoped>
.ui-prose-blockquote {
  margin: 1.4em 0;
  padding-inline-start: 16px;
  border-inline-start: 1px solid var(--ui-line);
  color: var(--ui-muted);
}
</style>
