<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h2 class="ui-prose-h2"><slot /></h2>
</template>

<style scoped>
.ui-prose-h2 {
  margin: 2.4em 0 0.6em;
  font-family: var(--ui-font-display);
  font-size: clamp(24px, 2.4vw, 32px);
  font-weight: 400;
  letter-spacing: -0.015em;
  line-height: 1.15;
}
</style>
