<script setup lang="ts">
const { site } = useAppConfig()
const { t } = useI18n()
const { href, current } = useSectionHref()

const items = computed(() =>
  site.nav.map(item => ({
    to: item.to,
    label: t(item.label),
    href: item.external ? item.to : href(item.to),
    external: Boolean(item.external),
    current: !item.external && current(item.to),
  })),
)
</script>

<template>
  <nav class="site-nav">
    <template
      v-for="item in items"
      :key="item.to"
    >
      <a
        v-if="item.external"
        class="site-link"
        :href="item.href"
        >{{ item.label }}</a
      >
      <NuxtLink
        v-else
        class="site-link"
        :to="item.href"
        :aria-current="item.current ? 'page' : undefined"
      >
        {{ item.label }}
      </NuxtLink>
    </template>
  </nav>
</template>

<style scoped>
.site-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5em 2em;
  min-width: 0;
}

.site-link {
  color: var(--ui-muted);
  text-decoration: none;
}

.site-link:hover,
.site-link[aria-current] {
  color: var(--ui-fg);
}

.site-link:focus-visible {
  outline: 1px solid var(--ui-accent);
  outline-offset: 4px;
}

@media (max-width: 860px) {
  .site-nav {
    justify-content: flex-end;
    gap: 8px 16px;
  }
}

@media (max-width: 600px) {
  .site-nav {
    justify-content: flex-start;
  }
}
</style>
