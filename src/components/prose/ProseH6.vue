<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h6 class="ui-prose-h6"><slot /></h6>
</template>

<style scoped>
.ui-prose-h6 {
  margin: 1.6em 0 0.4em;
  color: var(--ui-faint);
  font-family: var(--ui-font-meta);
  font-size: 11px;
  font-weight: normal;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
</style>
