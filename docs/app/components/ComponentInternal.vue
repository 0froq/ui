<script setup lang="ts">
import { Badge } from '@froq/ui'

const props = defineProps<{
  /** Components that render this one. Omit it where only the badge fits, such as a concept list. */
  usedBy?: string[]
}>()

const { t } = useI18n()
const list = computed(() => props.usedBy?.join(t('components.internal.separator')) ?? '')
</script>

<template>
  <span class="internal-note">
    <Badge>{{ t('components.internal.badge') }}</Badge>
    <template v-if="usedBy?.length">
      {{ t('components.internal.note', { components: list }) }}
    </template>
  </span>
</template>

<style scoped>
.internal-note {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px 12px;
  vertical-align: middle;
  font-weight: 400;
  line-height: 1.5;
}

.internal-note :deep(.ui-badge) {
  flex-shrink: 0;
}
</style>
