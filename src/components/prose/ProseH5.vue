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
  font-family: var(--ui-font-display);
  font-size: 18px;
  font-weight: 400;
  line-height: 1.4;
}
</style>
