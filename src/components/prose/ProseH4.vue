<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h4 class="ui-prose-h4"><slot /></h4>
</template>

<style scoped>
.ui-prose-h4 {
  margin: 1.75em 0 0.5em;
  font-family: var(--ui-font-display);
  font-size: 24px;
  font-weight: 400;
  line-height: 1.4;
}
</style>
