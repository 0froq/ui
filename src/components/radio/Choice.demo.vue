<script setup lang="ts">
import { ref } from 'vue'
import Choice from './Choice.vue'

type Tone = 'quiet' | 'plain' | 'loud'

const tone = ref<Tone>('plain')
const circled = ref<Tone>('plain')
const stacked = ref<Tone>('quiet')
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
      v-model="stacked"
      orientation="vertical"
      label="Tone"
      :options="tones"
    />
  </div>
  <p class="demo-readout">{{ tone }} / {{ circled }} / {{ stacked }}</p>
</template>

<style scoped>
.ui-choice-demo {
  display: grid;
  gap: 24px;
  justify-items: start;
}
</style>
