<script setup lang="ts">
import { computed } from 'vue'
import AppSettings from './views/AppSettings.vue'
import { useLocalStorage } from './composables/useLocalStorage'

const count = useLocalStorage<number>('count', 0)
const settings = useLocalStorage<{ step: number; _min: number | null; _max: number | null }>(
  'settings',
  { step: 1, _min: null, _max: null },
)

const min = computed<number | null>({
  get: () => settings.value._min,
  set: (value: number | '' | null) => {
    settings.value._min = value === '' ? null : value
  },
})

const max = computed<number | null>({
  get: () => settings.value._max,
  set: (value: number | '' | null) => {
    settings.value._max = value === '' ? null : value
  },
})

const increment = () => {
  const newValue = count.value + settings.value.step
  if (max.value !== null && newValue > max.value) {
    count.value = max.value
  } else {
    count.value = newValue
  }
}

const decrement = () => {
  const newValue = count.value - settings.value.step
  if (min.value !== null && newValue < min.value) {
    count.value = min.value
  } else {
    count.value = newValue
  }
}

const reset = () => {
  if (min.value !== null && min.value > 0) {
    count.value = min.value
  } else if (max.value !== null && max.value < 0) {
    count.value = max.value
  } else {
    count.value = 0
  }
}
</script>

<template>
  <v-card min-width="300" background="var(--color-background)" theme="system">
    <div class="pa-3 d-flex align-center justify-center flex-column ga-6">
      <h4 class="text-h5 font-weight-medium">Counter</h4>
      <h1 class="text-h2 font-weight-bold">{{ count }}</h1>
      <div class="d-flex ga-2">
        <v-btn @click="decrement" :disabled="min !== null && count <= min" variant="tonal">-</v-btn>
        <v-btn @click="reset" class="text-none font-weight-bold" variant="tonal">Reset</v-btn>
        <v-btn @click="increment" :disabled="max !== null && count >= max" variant="tonal">+</v-btn>
      </div>
    </div>
    <v-divider></v-divider>
    <AppSettings v-model:step="settings.step" v-model:max="max" v-model:min="min" />
  </v-card>
</template>
