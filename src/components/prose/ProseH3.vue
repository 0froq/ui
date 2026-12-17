<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h3 class="ui-prose-h3"><slot /></h3>
</template>

<style scoped>
.ui-prose-h3 {
  margin: 2em 0 0.5em;
  font-family: var(--ui-font-display);
  font-size: 24px;
  font-weight: 400;
  line-height: 1.3;
}
</style>
