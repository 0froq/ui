<script setup lang="ts">
defineProps<{
  name: string
  to: string
}>()
defineSlots<{
  default?: () => unknown
  value?: () => unknown
}>()
</script>

<template>
  <article class="home-demo">
    <NuxtLink
      class="home-demo-name"
      :to="to"
    >
      {{ name }}
    </NuxtLink>
    <div class="home-demo-body">
      <slot />
    </div>
    <p class="home-demo-value">
      <slot name="value">&nbsp;</slot>
    </p>
  </article>
</template>

<style scoped>
.home-demo {
  display: flex;
  flex-direction: column;
  min-width: 0;
  max-width: 22rem;
  padding: 14px 14px 10px;
  border: 1px dashed var(--ui-line);
  border-radius: var(--ui-radius);
}

.home-demo-name {
  align-self: start;
  font-family: var(--ui-font-text);
  font-size: 14px;
  text-decoration: underline;
  text-decoration-color: var(--ui-faint);
  text-underline-offset: 3px;
  transition: text-decoration-color var(--ui-dur) var(--ui-ease);
}

.home-demo-name:hover {
  text-decoration-color: var(--ui-fg);
}

@media (prefers-reduced-motion: reduce) {
  .home-demo-name {
    transition: none;
  }
}

.home-demo-body {
  display: grid;
  gap: 10px;
  justify-items: start;
  min-width: 0;
  margin-top: 12px;
}

.home-demo-value {
  min-height: 1.5em;
  margin: 12px 0 0;
  color: var(--ui-muted);
  font-family: var(--ui-font-meta);
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
</style>
