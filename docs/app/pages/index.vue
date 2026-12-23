<script setup lang="ts">
import { CodeBlock, ProseA } from '@froq/ui'

const { t } = useI18n()
const link = useSiteLink()
const catalog = componentCatalog()
const count = catalog.reduce((total, concept) => total + concept.items.length, 0)

usePaperOgImage(
  {
    title: 'froq/ui',
    description: () => t('hero.lede'),
  },
  { title: 'froq/ui' },
)
</script>

<template>
  <div class="home-sheet">
    <section class="home-intro">
      <div class="home-identity">
        <p class="home-eyebrow">
          {{ t('hero.tagline') }}
        </p>
        <h1>froq/ui<span>.</span></h1>
        <p class="home-lede">
          {{ t('hero.lede') }}
        </p>
        <div class="home-actions">
          <NuxtLink
            v-slot="{ href, navigate }"
            custom
            :to="link('/components')"
          >
            <ProseA
              :href="href"
              @click="navigate"
            >
              {{ t('hero.browse') }}
            </ProseA>
          </NuxtLink>
          <NuxtLink
            v-slot="{ href, navigate }"
            custom
            :to="link('/docs')"
          >
            <ProseA
              :href="href"
              @click="navigate"
            >
              {{ t('hero.cta') }}
            </ProseA>
          </NuxtLink>
        </div>
      </div>
    </section>
    <section
      class="home-demos"
      aria-labelledby="demo-title"
    >
      <div class="home-section-head">
        <h2 id="demo-title">
          {{ t('components.title') }}
        </h2>
        <p>{{ t('components.count', { n: count }) }}</p>
      </div>
      <HomeDemos :to="path => link(path)" />
    </section>
    <aside class="home-draft">
      <p>{{ t('components.statusGate') }}</p>
    </aside>
    <section class="home-foundation">
      <h2>{{ t('hero.contract') }}</h2>
      <div>
        <p>{{ t('hero.contractDescription') }}</p>
        <NuxtLink :to="link('/docs/tokens')">
          {{ t('hero.contractLink') }}
        </NuxtLink>
      </div>
      <CodeBlock
        :code="`import '@froq/ui/tokens.css'\nimport { Choice, Toggle } from '@froq/ui'`"
        :copy-label="t('components.copy')"
        :copied-label="t('components.copied')"
        :copy-error-label="t('components.copyFailed')"
      />
    </section>
  </div>
</template>

<style scoped>
.home-sheet {
  max-width: 1680px;
  margin: 0 auto;
  padding: clamp(144px, 18vh, 220px) var(--pad) 72px;
}

.home-intro {
  padding-bottom: clamp(56px, 8vh, 100px);
}

.home-eyebrow,
.home-section-head > p {
  font-family: var(--ui-font-meta);
  font-size: 11px;
  font-weight: 400;
  color: var(--ui-muted);
}

.home-eyebrow {
  margin: 0 0 28px;
}

h1 {
  margin: 0 0 32px -0.04em;
  font-family: var(--ui-font-display);
  font-weight: 400;
  font-size: calc(clamp(88px, 13vw, 208px) * var(--display-scale));
  line-height: 0.85;
  letter-spacing: -0.045em;
}

h1 > span {
  color: var(--ui-accent);
}

.home-lede {
  max-width: 28rem;
  margin: 0;
  color: var(--ui-muted);
  font-size: clamp(16px, 1.3vw, 19px);
}

.home-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 20px 28px;
  margin-top: 32px;
  align-items: baseline;
  font-size: 14px;
}

.home-actions > a:last-child {
  color: var(--ui-muted);
}

.home-demos {
  padding-bottom: 56px;
}

.home-draft {
  padding: 16px 0;
  border-block: 1px solid var(--ui-line);
}

.home-draft p {
  max-width: 38rem;
  margin: 0;
  color: var(--ui-muted);
  font-size: 13px;
}

.home-section-head {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
}

h2 {
  margin: 0;
  font-family: var(--ui-font-display);
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 400;
  line-height: 1.2;
}

.home-section-head > p {
  margin: 0;
}

.home-foundation {
  display: grid;
  grid-template-columns: minmax(0, 0.7fr) minmax(0, 1fr) minmax(0, 1.3fr);
  align-items: start;
  gap: 32px;
  padding-top: 32px;
  border-top: 1px solid var(--ui-line);
}

.home-foundation p {
  margin: 0 0 20px;
  color: var(--ui-muted);
  font-size: 14px;
}

.home-foundation a {
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 3px;
  transition: text-decoration-color 0.3s var(--ui-ease);
}

.home-foundation a:hover {
  text-decoration-color: currentColor;
}

.home-foundation :deep(.ui-code-block) {
  min-width: 0;
}

@media (max-width: 1000px) {
  .home-foundation {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .home-foundation h2 {
    grid-column: 1 / -1;
  }
}

@media (max-width: 700px) {
  .home-sheet {
    padding-top: 144px;
  }

  .home-foundation {
    grid-template-columns: minmax(0, 1fr);
  }

  h1 {
    font-size: calc(clamp(80px, 20vw, 140px) * var(--display-scale));
  }
}
</style>
