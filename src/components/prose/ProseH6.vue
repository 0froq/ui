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
  font-family: var(--ui-font-display);
  font-size: 16px;
  font-weight: 400;
  line-height: 1.4;
}
</style>
