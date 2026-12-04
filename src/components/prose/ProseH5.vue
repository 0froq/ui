<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h5 class="ui-prose-h5"><slot /></h5>
</template>

<style scoped>
.ui-prose-h5 {
  margin: 1.6em 0 0.4em;
  color: var(--ui-muted);
  font-family: var(--ui-font-meta);
  font-size: 11px;
  font-weight: normal;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
</style>
