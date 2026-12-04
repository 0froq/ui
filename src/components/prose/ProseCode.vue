<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <code class="ui-prose-code"><slot /></code>
</template>

<style scoped>
.ui-prose-code {
  padding: 0.1em 0.35em;
  border: 1px solid var(--ui-line);
  border-radius: 3px;
  font-family: var(--ui-font-meta);
  font-size: 0.86em;
}
</style>
