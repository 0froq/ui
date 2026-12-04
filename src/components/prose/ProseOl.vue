<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <ol class="ui-prose-ol">
    <slot />
  </ol>
</template>

<style scoped>
.ui-prose-ol {
  margin: 0 0 1em;
  padding-inline-start: 1.2em;
}
</style>
