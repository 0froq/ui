<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h5 class="ui-prose-h5"><slot /></h5>
</template>

<style scoped>
.ui-prose-h5 {
  margin: 1.5em 0 0.5em;
  color: var(--ui-fg);
  font-family: var(--ui-font-meta);
  font-size: 11px;
  font-weight: normal;
  letter-spacing: 0.08em;
  line-height: 1.4;
  text-transform: uppercase;
}
</style>
