<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <blockquote class="ui-prose-blockquote"><slot /></blockquote>
</template>

<style scoped>
.ui-prose-blockquote {
  margin: 1.5em 0;
  padding-inline-start: 1em;
  border-inline-start: 1px solid var(--ui-line);
  color: var(--ui-muted);
}

.ui-prose-blockquote > :deep(:first-child) {
  margin-top: 0;
}

.ui-prose-blockquote > :deep(:last-child) {
  margin-bottom: 0;
}
</style>
