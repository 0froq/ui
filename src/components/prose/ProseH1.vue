<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h1 class="ui-prose-h1"><slot /></h1>
</template>

<style scoped>
.ui-prose-h1 {
  margin: 0 0 0.5em;
  font-family: var(--ui-font-display);
  font-size: clamp(30px, 3vw, 40px);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.1;
}
</style>
