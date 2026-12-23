<script setup lang="ts">
import { IconButton, Toggle } from '@froq/ui'
import List from '@iconify-vue/solar/list-line-duotone'
import Moon from '@iconify-vue/solar/moon-line-duotone'
import Sun from '@iconify-vue/solar/sun-line-duotone'

const link = useSiteLink()
const { t } = useI18n()
const { theme, ready, toggle } = useTheme()
const {
  color: accent,
  custom: accentCustom,
  ready: accentReady,
  set: setAccent,
  reset: resetAccent,
} = useAccent()
// useTheme owns the persistence and the html attributes. Toggle only reads and requests a change.
const dark = computed({
  get: () => theme.value === 'dark',
  set: value => {
    if (value !== (theme.value === 'dark')) toggle()
  },
})
const { open: navOpen, available: hasSectionNav, trigger: navTrigger } = useSectionNavigation()

// Drawer returns focus to an HTMLElement. A component ref is the instance, not the button.
function bindNavTrigger(value: unknown): void {
  if (value instanceof HTMLElement) {
    navTrigger.value = value
    return
  }
  const el =
    value && typeof value === 'object' && '$el' in value ? (value as { $el: unknown }).$el : null
  navTrigger.value = el instanceof HTMLElement ? el : null
}
</script>

<template>
  <header class="l-top">
    <div class="l-brand-container">
      <IconButton
        v-if="hasSectionNav"
        :ref="bindNavTrigger"
        class="l-section-toggle"
        flavor="bare"
        :label="t('nav.section')"
        :aria-expanded="navOpen"
        aria-controls="section-navigation"
        aria-haspopup="dialog"
        @click="navOpen = !navOpen"
      >
        <template #icon>
          <List
            width="24"
            height="24"
            aria-hidden="true"
          />
        </template>
      </IconButton>
      <NuxtLink
        class="l-brand"
        :to="link('/')"
      >
        froq/ui<span class="l-dot">.</span>
      </NuxtLink>
    </div>
    <div class="l-actions">
      <SiteNav class="l-nav" />
      <div class="l-controls">
        <LanguageSwitcher />
        <Toggle
          v-model="dark"
          class="l-theme"
          :label="t('theme.label')"
          :disabled="!ready"
        >
          <template #off>
            <Sun
              width="20"
              height="20"
              aria-hidden="true"
            />
          </template>
          <template #on>
            <Moon
              width="20"
              height="20"
              aria-hidden="true"
            />
          </template>
        </Toggle>
        <label class="l-accent">
          <span class="l-accent-name">{{ t('theme.accent') }}</span>
          <input
            type="color"
            :value="accent"
            :disabled="!accentReady"
            :aria-label="t('theme.accent')"
            @input="setAccent(($event.target as HTMLInputElement).value)"
          />
        </label>
        <button
          v-if="accentCustom"
          type="button"
          class="l-accent-reset"
          @click="resetAccent"
        >
          {{ t('theme.accentReset') }}
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.l-brand-container {
  grid-column: 1;
  display: flex;
  align-items: center;
  gap: 16px;
}

.l-top {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: 72px;
  padding: 0 var(--pad);
  font-size: 14px;
}

.l-brand {
  grid-column: 1;
  font-family: var(--ui-font-display);
  font-size: calc(24px * var(--title-scale));
  letter-spacing: -0.01em;
}

.l-dot {
  color: var(--ui-accent);
}

.l-actions {
  grid-column: 3;
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

.l-nav {
  min-width: 0;
}

.l-controls {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 8px;
}

/* Toggle sizes a slotted icon to 1em, so the font size is the icon size. */
.l-theme {
  flex-shrink: 0;
  font-size: 20px;
}

.l-accent {
  position: relative;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
}

.l-accent-name {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.l-accent input {
  display: block;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 1px solid var(--ui-line);
  border-radius: var(--ui-radius);
  background: none;
  cursor: pointer;
}

.l-accent input::-webkit-color-swatch-wrapper {
  padding: 2px;
}

.l-accent input::-webkit-color-swatch {
  border: 0;
}

.l-accent input:focus-visible {
  outline: 1px solid var(--ui-accent);
  outline-offset: 3px;
}

.l-accent-reset {
  padding: 0;
  border: 0;
  background: none;
  color: var(--ui-muted);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.l-accent-reset:hover {
  color: var(--ui-fg);
}

.l-section-toggle {
  display: none;
  font-size: 16px;
  --ui-icon-button-glyph-size: 24px;
}

@media (max-width: 1024px) {
  .l-section-toggle {
    display: inline-grid;
  }
}

@media (max-width: 860px) {
  .l-top {
    grid-template-columns: auto minmax(0, 1fr);
    gap: 16px;
    align-items: center;
    height: auto;
    min-height: 72px;
    padding-block: 20px;
  }

  .l-actions {
    grid-column: 2;
    gap: 12px;
  }
}

@media (max-width: 600px) {
  .l-top {
    row-gap: 12px;
  }

  .l-brand {
    grid-row: 1;
  }

  .l-actions {
    display: contents;
  }

  .l-controls {
    grid-column: 2;
    grid-row: 1;
    justify-self: end;
  }

  .l-nav {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}
</style>
