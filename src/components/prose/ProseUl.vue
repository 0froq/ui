<script setup lang="ts">
defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <ul class="ui-prose-ul">
    <slot />
  </ul>
</template>

<style scoped>
.ui-prose-ul {
  margin: 0 0 1em;
  padding-inline-start: 1.2em;
}
</style>
