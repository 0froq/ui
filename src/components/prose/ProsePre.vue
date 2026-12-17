<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <pre class="ui-prose-pre"><slot /></pre>
</template>

<style scoped>
.ui-prose-pre {
  margin: 1.5em 0;
  padding: 16px 18px;
  border: 1px solid var(--ui-line);
  border-radius: var(--ui-radius);
  background: var(--ui-bg);
  font-family: var(--ui-font-meta);
  font-size: 13.5px;
  line-height: 1.6;
  overflow-x: auto;
}
</style>
