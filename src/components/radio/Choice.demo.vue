<script setup lang="ts">
import { ref } from 'vue'
import Choice from './Choice.vue'

type Tone = 'quiet' | 'plain' | 'loud'

const tone = ref<Tone>('plain')
const circled = ref<Tone>('plain')
const alignment = ref<'left' | 'center' | 'right'>('left')
const density = ref<'compact' | 'cosy' | 'relaxed'>('cosy')
const tones: { value: Tone; label: string }[] = [
  { value: 'quiet', label: 'quiet' },
  { value: 'plain', label: 'plain' },
  { value: 'loud', label: 'loud' },
]
</script>

<template>
  <div class="ui-choice-demo">
    <Choice
      v-model="tone"
      label="Tone"
      :options="tones"
    />
    <Choice
      v-model="circled"
      flavor="circle"
      label="Tone"
      :options="tones"
    />
    <Choice
      v-model="alignment"
      flavor="framed"
      label="Alignment"
      :options="[
        { value: 'left', label: 'Left' },
        { value: 'center', label: 'Center' },
        { value: 'right', label: 'Right' },
      ]"
    />
    <Choice
      v-model="density"
      flavor="framed"
      orientation="vertical"
      label="Density"
      :options="[
        { value: 'compact', label: 'Compact' },
        { value: 'cosy', label: 'Cosy' },
        { value: 'relaxed', label: 'Relaxed', disabled: true },
      ]"
    />
  </div>
  <p class="demo-readout"> {{ tone }} / {{ circled }} / {{ alignment }} / {{ density }} </p>
</template>

<style scoped>
.ui-choice-demo {
  display: grid;
  gap: 24px;
  justify-items: start;
}
</style>
