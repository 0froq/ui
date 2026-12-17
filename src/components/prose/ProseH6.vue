<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h6 class="ui-prose-h6"><slot /></h6>
</template>

<style scoped>
.ui-prose-h6 {
  margin: 1.5em 0 0.5em;
  color: var(--ui-muted);
  font-family: var(--ui-font-meta);
  font-size: 11px;
  font-weight: normal;
  letter-spacing: 0.08em;
  line-height: 1.4;
  text-transform: uppercase;
}
</style>
