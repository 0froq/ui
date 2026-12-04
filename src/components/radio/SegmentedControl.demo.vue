<script setup lang="ts">
import { ref } from 'vue'
import SegmentedControl from './SegmentedControl.vue'

const alignment = ref<'' | 'left' | 'center' | 'right'>('left')
const sort = ref<'' | 'name' | 'date'>('name')
const density = ref<'' | 'compact' | 'cosy' | 'relaxed'>('cosy')
</script>

<template>
  <div class="ui-segmented-control-demo">
    <SegmentedControl
      v-model="alignment"
      label="Alignment"
      :options="[
        { value: 'left', label: 'Left' },
        { value: 'center', label: 'Center' },
        { value: 'right', label: 'Right' },
      ]"
    />
    <SegmentedControl
      v-model="sort"
      label="Sort by"
      :options="[
        { value: 'name', label: 'Name' },
        { value: 'date', label: 'Date' },
      ]"
    />
    <SegmentedControl
      v-model="density"
      label="Density"
      orientation="vertical"
      :options="[
        { value: 'compact', label: 'Compact' },
        { value: 'cosy', label: 'Cosy' },
        { value: 'relaxed', label: 'Relaxed', disabled: true },
      ]"
    />
  </div>
</template>

<style scoped>
.ui-segmented-control-demo {
  display: grid;
  gap: 24px;
  justify-items: start;
}
</style>
