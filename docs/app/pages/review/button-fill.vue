<script setup lang="ts">
import BellBold from '@iconify-vue/solar/bell-bold'
import BellLinear from '@iconify-vue/solar/bell-linear'
import VolumeBold from '@iconify-vue/solar/volume-bold'
import VolumeCrossLinear from '@iconify-vue/solar/volume-cross-linear'
import { reactive } from 'vue'
import Button from '../../../../src/components/button/Button.vue'
import IconButton from '../../../../src/components/button/IconButton.vue'
import ToggleButton from '../../../../src/components/button/ToggleButton.vue'
import ToggleIconButton from '../../../../src/components/button/ToggleIconButton.vue'

const schemes = [
  {
    id: 'now',
    title: 'Now',
    note: '现在：按下/选中的开关铺 10% tone 底，bare 图标按钮悬停铺 --ui-wash；带框的悬停只有描边和文字变化。',
  },
  {
    id: 'hover',
    title: 'Option A · hover wash on framed buttons',
    note: '四个带框按钮的悬停都铺一层 --ui-wash（6%）。按下/选中的 tone 底不动。',
  },
  {
    id: 'rest',
    title: 'Option B · resting wash on framed buttons',
    note: '带框按钮静止就铺 --ui-wash，悬停加深到 9%。这是另一套外观，不是只补悬停。',
  },
]
const state = reactive(
  schemes.map(() => ({
    off: false,
    on: true,
    pause: false,
    play: true,
    bareOff: false,
    bareOn: true,
  })),
)
</script>

<template>
  <DocPage
    title="Batch 3 · button fill"
    lede="All four action boxes under the candidates. Hover each button, including the pressed ones."
  >
    <section
      v-for="(scheme, index) in schemes"
      :key="scheme.id"
      class="scheme"
      :class="`scheme-${scheme.id}`"
    >
      <h2>{{ scheme.title }}</h2>
      <p class="note">{{ scheme.note }}</p>

      <p class="cap">actions</p>
      <div class="row">
        <Button>Save</Button>
        <IconButton label="Notify">
          <template #icon>
            <BellLinear />
          </template>
          <template #iconHover>
            <BellBold />
          </template>
        </IconButton>
        <IconButton
          label="Notify"
          flavor="bare"
        >
          <template #icon>
            <BellLinear />
          </template>
          <template #iconHover>
            <BellBold />
          </template>
        </IconButton>
      </div>

      <p class="cap">toggles: off · on</p>
      <div class="row">
        <ToggleButton
          v-model="state[index].off"
          off-text="Mute"
          on-text="Unmute"
        />
        <ToggleButton
          v-model="state[index].on"
          off-text="Mute"
          on-text="Unmute"
          tone="accent"
        />
        <ToggleIconButton
          v-model="state[index].pause"
          label="Volume"
        >
          <template #icon>
            <VolumeCrossLinear />
          </template>
          <template #iconOn>
            <VolumeBold />
          </template>
        </ToggleIconButton>
        <ToggleIconButton
          v-model="state[index].play"
          label="Volume"
          tone="accent"
        >
          <template #icon>
            <VolumeCrossLinear />
          </template>
          <template #iconOn>
            <VolumeBold />
          </template>
        </ToggleIconButton>
        <ToggleIconButton
          v-model="state[index].bareOff"
          label="Volume"
          flavor="bare"
        >
          <template #icon>
            <VolumeCrossLinear />
          </template>
          <template #iconOn>
            <VolumeBold />
          </template>
        </ToggleIconButton>
        <ToggleIconButton
          v-model="state[index].bareOn"
          label="Volume"
          flavor="bare"
          tone="accent"
        >
          <template #icon>
            <VolumeCrossLinear />
          </template>
          <template #iconOn>
            <VolumeBold />
          </template>
        </ToggleIconButton>
      </div>
    </section>
  </DocPage>
</template>

<style scoped>
.scheme {
  padding-block: 28px;
  border-top: 1px solid var(--ui-line);
}

.scheme:first-of-type {
  border-top: 0;
}

.scheme h2 {
  margin: 0 0 8px;
  font-family: var(--ui-font-display);
  font-size: 24px;
  font-weight: 400;
  line-height: 1.2;
}

.note {
  margin: 0 0 16px;
  color: var(--ui-muted);
  font-size: 14px;
}

.cap {
  margin: 16px 0 8px;
  color: var(--ui-muted);
  font-family: var(--ui-font-meta);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}

/* Option A: hover wash on every framed button. */
.scheme-hover
  :deep(.ui-button:hover:not(:disabled):not(.is-success):not(.is-error):not(.is-pending)),
.scheme-hover
  :deep(
    .ui-icon-button:not(.is-bare):hover:not(:disabled):not(.is-success):not(.is-error):not(
        .is-pending
      )
  ),
.scheme-hover :deep(.ui-toggle-button:hover:not(:disabled):not(.is-on)),
.scheme-hover :deep(.ui-toggle-icon-button:not(.is-bare):not(.is-on):hover:not(:disabled)) {
  background: var(--ui-wash);
}

/* Option B: resting wash, hover deepens. */
.scheme-rest :deep(.ui-button),
.scheme-rest :deep(.ui-icon-button:not(.is-bare)),
.scheme-rest :deep(.ui-toggle-button:not(.is-on)),
.scheme-rest :deep(.ui-toggle-icon-button:not(.is-bare):not(.is-on)) {
  background: var(--ui-wash);
}

.scheme-rest
  :deep(.ui-button:hover:not(:disabled):not(.is-success):not(.is-error):not(.is-pending)),
.scheme-rest
  :deep(
    .ui-icon-button:not(.is-bare):hover:not(:disabled):not(.is-success):not(.is-error):not(
        .is-pending
      )
  ),
.scheme-rest :deep(.ui-toggle-button:not(.is-on):hover:not(:disabled)),
.scheme-rest :deep(.ui-toggle-icon-button:not(.is-bare):not(.is-on):hover:not(:disabled)) {
  background: color-mix(in srgb, var(--ui-fg) 9%, transparent);
}
</style>
