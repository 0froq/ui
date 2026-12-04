<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <h4 class="ui-prose-h4"><slot /></h4>
</template>

<style scoped>
.ui-prose-h4 {
  margin: 1.8em 0 0.4em;
  font-family: var(--ui-font-text);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
}
</style>
